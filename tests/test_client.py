"""Tests for the KlaviyoFlowsClient (uses respx to mock HTTP)."""

import json

import httpx
import pytest
import respx

from klaviyo_flows.client import KlaviyoAPIError, KlaviyoFlowsClient, RateLimitError


@pytest.fixture
def client():
    return KlaviyoFlowsClient("pk_test_key_123")


FLOW_RESPONSE = {
    "data": {
        "type": "flow",
        "id": "FLOW_1",
        "attributes": {"name": "Test Flow", "status": "draft"},
    }
}

FLOWS_LIST_RESPONSE = {
    "data": [
        {"type": "flow", "id": "F1", "attributes": {"name": "Flow 1", "status": "draft"}},
        {"type": "flow", "id": "F2", "attributes": {"name": "Flow 2", "status": "live"}},
    ],
    "links": {},
}


@respx.mock
@pytest.mark.asyncio
async def test_create_flow(client):
    route = respx.post("https://a.klaviyo.com/api/flows").mock(
        return_value=httpx.Response(201, json=FLOW_RESPONSE)
    )
    result = await client.create_flow({"data": {"type": "flow", "attributes": {"name": "Test"}}})
    assert result["data"]["id"] == "FLOW_1"
    assert route.called
    # Check auth header
    request = route.calls[0].request
    assert request.headers["Authorization"] == "Klaviyo-API-Key pk_test_key_123"
    assert request.headers["revision"] == "2026-01-15"


@respx.mock
@pytest.mark.asyncio
async def test_get_flow(client):
    respx.get("https://a.klaviyo.com/api/flows/FLOW_1").mock(
        return_value=httpx.Response(200, json=FLOW_RESPONSE)
    )
    result = await client.get_flow("FLOW_1")
    assert result["data"]["attributes"]["name"] == "Test Flow"


@respx.mock
@pytest.mark.asyncio
async def test_get_flow_with_definition(client):
    route = respx.get("https://a.klaviyo.com/api/flows/FLOW_1").mock(
        return_value=httpx.Response(200, json=FLOW_RESPONSE)
    )
    await client.get_flow("FLOW_1", include_definition=True)
    assert "additional-fields%5Bflow%5D=definition" in str(route.calls[0].request.url)


@respx.mock
@pytest.mark.asyncio
async def test_list_flows(client):
    respx.get("https://a.klaviyo.com/api/flows").mock(
        return_value=httpx.Response(200, json=FLOWS_LIST_RESPONSE)
    )
    result = await client.list_flows()
    assert len(result["data"]) == 2


@respx.mock
@pytest.mark.asyncio
async def test_list_flows_with_filter(client):
    route = respx.get("https://a.klaviyo.com/api/flows").mock(
        return_value=httpx.Response(200, json=FLOWS_LIST_RESPONSE)
    )
    await client.list_flows(filter='equals(status,"draft")')
    assert "filter=" in str(route.calls[0].request.url)


@respx.mock
@pytest.mark.asyncio
async def test_update_flow_status(client):
    route = respx.patch("https://a.klaviyo.com/api/flows/FLOW_1").mock(
        return_value=httpx.Response(200, json=FLOW_RESPONSE)
    )
    await client.update_flow_status("FLOW_1", "live")
    body = json.loads(route.calls[0].request.content)
    assert body["data"]["attributes"]["status"] == "live"


@respx.mock
@pytest.mark.asyncio
async def test_delete_flow(client):
    respx.delete("https://a.klaviyo.com/api/flows/FLOW_1").mock(
        return_value=httpx.Response(204)
    )
    result = await client.delete_flow("FLOW_1")
    assert result is None


@respx.mock
@pytest.mark.asyncio
async def test_get_actions_for_flow(client):
    response = {"data": [{"type": "flow-action", "id": "A1"}], "links": {}}
    respx.get("https://a.klaviyo.com/api/flows/FLOW_1/flow-actions").mock(
        return_value=httpx.Response(200, json=response)
    )
    result = await client.get_actions_for_flow("FLOW_1")
    assert len(result["data"]) == 1


@respx.mock
@pytest.mark.asyncio
async def test_get_flow_message(client):
    response = {"data": {"type": "flow-message", "id": "MSG_1"}}
    respx.get("https://a.klaviyo.com/api/flow-messages/MSG_1").mock(
        return_value=httpx.Response(200, json=response)
    )
    result = await client.get_flow_message("MSG_1")
    assert result["data"]["id"] == "MSG_1"


@respx.mock
@pytest.mark.asyncio
async def test_rate_limit_retry(client):
    route = respx.get("https://a.klaviyo.com/api/flows/F1").mock(
        side_effect=[
            httpx.Response(429, headers={"Retry-After": "0"}),
            httpx.Response(200, json=FLOW_RESPONSE),
        ]
    )
    result = await client.get_flow("F1")
    assert result["data"]["id"] == "FLOW_1"
    assert route.call_count == 2


@respx.mock
@pytest.mark.asyncio
async def test_rate_limit_exhausted(client):
    client._max_retries = 0
    respx.get("https://a.klaviyo.com/api/flows/F1").mock(
        return_value=httpx.Response(429, headers={"Retry-After": "0"})
    )
    with pytest.raises(RateLimitError):
        await client.get_flow("F1")


@respx.mock
@pytest.mark.asyncio
async def test_api_error(client):
    respx.get("https://a.klaviyo.com/api/flows/BAD").mock(
        return_value=httpx.Response(404, json={"errors": [{"detail": "Not found"}]})
    )
    with pytest.raises(KlaviyoAPIError) as exc_info:
        await client.get_flow("BAD")
    assert exc_info.value.status_code == 404


@respx.mock
@pytest.mark.asyncio
async def test_paginate(client):
    page1 = {
        "data": [{"id": "F1"}],
        "links": {"next": "https://a.klaviyo.com/api/flows?page%5Bcursor%5D=abc"},
    }
    page2 = {
        "data": [{"id": "F2"}],
        "links": {},
    }
    # Use side_effect so the single route returns page1 first, then page2
    respx.route(method="GET", url__startswith="https://a.klaviyo.com/api/flows").mock(
        side_effect=[
            httpx.Response(200, json=page1),
            httpx.Response(200, json=page2),
        ]
    )
    first = await client.list_flows()
    all_items = await client.paginate(first)
    assert len(all_items) == 2


@pytest.mark.asyncio
async def test_context_manager():
    async with KlaviyoFlowsClient("pk_test") as client:
        with respx.mock:
            respx.get("https://a.klaviyo.com/api/flows/F1").mock(
                return_value=httpx.Response(200, json=FLOW_RESPONSE)
            )
            result = await client.get_flow("F1")
            assert result["data"]["id"] == "FLOW_1"
