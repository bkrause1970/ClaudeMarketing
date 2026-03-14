"""Tests for the generic RestConnector."""

import json

import httpx
import pytest
import respx

from klaviyo_flows.rest_connector import (
    BasicAuth,
    BearerAuth,
    ContentType,
    HTTPError,
    HeaderAuth,
    NoAuth,
    QueryParamAuth,
    RateLimitedError,
    RestConnector,
)

BASE = "https://api.example.com/v1"


@pytest.fixture
def connector():
    return RestConnector(BASE, auth=BearerAuth("tok_test"))


# ── Auth strategies ──────────────────────────────────────────────────────


def test_no_auth():
    h = NoAuth().apply({"Accept": "application/json"})
    assert "Authorization" not in h


def test_bearer_auth():
    h = BearerAuth("abc").apply({})
    assert h["Authorization"] == "Bearer abc"


def test_header_auth():
    h = HeaderAuth("X-API-Key", "key123").apply({})
    assert h["X-API-Key"] == "key123"


def test_basic_auth():
    h = BasicAuth("user", "pass").apply({})
    assert h["Authorization"].startswith("Basic ")
    import base64
    decoded = base64.b64decode(h["Authorization"].split(" ")[1]).decode()
    assert decoded == "user:pass"


def test_query_param_auth_leaves_headers():
    h = QueryParamAuth("api_key", "secret").apply({"Accept": "text/html"})
    assert "api_key" not in h
    assert h["Accept"] == "text/html"


# ── GET ──────────────────────────────────────────────────────────────────


@respx.mock
@pytest.mark.asyncio
async def test_get(connector):
    route = respx.get(f"{BASE}/users").mock(
        return_value=httpx.Response(200, json={"data": [{"id": 1}]})
    )
    result = await connector.get("/users")
    assert result["data"][0]["id"] == 1
    assert route.calls[0].request.headers["Authorization"] == "Bearer tok_test"


@respx.mock
@pytest.mark.asyncio
async def test_get_with_params(connector):
    route = respx.get(f"{BASE}/users").mock(
        return_value=httpx.Response(200, json={"data": []})
    )
    await connector.get("/users", params={"active": "true"})
    assert "active=true" in str(route.calls[0].request.url)


# ── POST ─────────────────────────────────────────────────────────────────


@respx.mock
@pytest.mark.asyncio
async def test_post_json(connector):
    route = respx.post(f"{BASE}/users").mock(
        return_value=httpx.Response(201, json={"data": {"id": 42}})
    )
    result = await connector.post("/users", json={"name": "Alice"})
    assert result["data"]["id"] == 42
    body = json.loads(route.calls[0].request.content)
    assert body["name"] == "Alice"


# ── PATCH ────────────────────────────────────────────────────────────────


@respx.mock
@pytest.mark.asyncio
async def test_patch(connector):
    route = respx.patch(f"{BASE}/users/1").mock(
        return_value=httpx.Response(200, json={"data": {"id": 1, "name": "Bob"}})
    )
    result = await connector.patch("/users/1", json={"name": "Bob"})
    assert result["data"]["name"] == "Bob"


# ── PUT ──────────────────────────────────────────────────────────────────


@respx.mock
@pytest.mark.asyncio
async def test_put(connector):
    respx.put(f"{BASE}/users/1").mock(
        return_value=httpx.Response(200, json={"ok": True})
    )
    result = await connector.put("/users/1", json={"name": "Charlie"})
    assert result["ok"] is True


# ── DELETE ───────────────────────────────────────────────────────────────


@respx.mock
@pytest.mark.asyncio
async def test_delete_204(connector):
    respx.delete(f"{BASE}/users/1").mock(return_value=httpx.Response(204))
    result = await connector.delete("/users/1")
    assert result is None


@respx.mock
@pytest.mark.asyncio
async def test_delete_200(connector):
    respx.delete(f"{BASE}/users/1").mock(
        return_value=httpx.Response(200, json={"deleted": True})
    )
    result = await connector.delete("/users/1")
    assert result["deleted"] is True


# ── Error handling ───────────────────────────────────────────────────────


@respx.mock
@pytest.mark.asyncio
async def test_http_error(connector):
    respx.get(f"{BASE}/nope").mock(
        return_value=httpx.Response(404, json={"error": "not found"})
    )
    with pytest.raises(HTTPError) as exc_info:
        await connector.get("/nope")
    assert exc_info.value.status_code == 404
    assert exc_info.value.body["error"] == "not found"


@respx.mock
@pytest.mark.asyncio
async def test_raise_for_status_disabled():
    conn = RestConnector(BASE, raise_for_status=False)
    respx.get(f"{BASE}/nope").mock(
        return_value=httpx.Response(500, json={"error": "boom"})
    )
    result = await conn.get("/nope")
    assert result["error"] == "boom"


# ── Rate limiting ────────────────────────────────────────────────────────


@respx.mock
@pytest.mark.asyncio
async def test_rate_limit_retry(connector):
    connector._backoff_base = 0  # skip delays in tests
    route = respx.get(f"{BASE}/items").mock(
        side_effect=[
            httpx.Response(429, headers={"Retry-After": "0"}),
            httpx.Response(200, json={"ok": True}),
        ]
    )
    result = await connector.get("/items")
    assert result["ok"] is True
    assert route.call_count == 2


@respx.mock
@pytest.mark.asyncio
async def test_rate_limit_exhausted():
    conn = RestConnector(BASE, max_retries=0)
    respx.get(f"{BASE}/items").mock(
        return_value=httpx.Response(429, headers={"Retry-After": "0"})
    )
    with pytest.raises(RateLimitedError):
        await conn.get("/items")


# ── Query param auth ────────────────────────────────────────────────────


@respx.mock
@pytest.mark.asyncio
async def test_query_param_auth():
    conn = RestConnector(BASE, auth=QueryParamAuth("api_key", "secret"))
    route = respx.get(f"{BASE}/data").mock(
        return_value=httpx.Response(200, json={"ok": True})
    )
    await conn.get("/data")
    assert "api_key=secret" in str(route.calls[0].request.url)


# ── Content type ─────────────────────────────────────────────────────────


@respx.mock
@pytest.mark.asyncio
async def test_json_api_content_type():
    conn = RestConnector(BASE, content_type=ContentType.JSON_API)
    route = respx.get(f"{BASE}/flows").mock(
        return_value=httpx.Response(200, json={"data": []})
    )
    await conn.get("/flows")
    assert route.calls[0].request.headers["Content-Type"] == "application/vnd.api+json"


# ── Context manager ─────────────────────────────────────────────────────


@pytest.mark.asyncio
async def test_context_manager():
    async with RestConnector(BASE, auth=BearerAuth("tok")) as conn:
        with respx.mock:
            respx.get(f"{BASE}/ping").mock(
                return_value=httpx.Response(200, json={"pong": True})
            )
            result = await conn.get("/ping")
            assert result["pong"] is True


# ── Pagination ───────────────────────────────────────────────────────────


@respx.mock
@pytest.mark.asyncio
async def test_paginate_cursor(connector):
    page1 = {
        "data": [{"id": 1}],
        "links": {"next": f"{BASE}/items?page%5Bcursor%5D=abc"},
    }
    page2 = {
        "data": [{"id": 2}],
        "links": {},
    }
    respx.route(method="GET", url__startswith=f"{BASE}/items").mock(
        side_effect=[
            httpx.Response(200, json=page1),
            httpx.Response(200, json=page2),
        ]
    )
    items = await connector.paginate("/items")
    assert len(items) == 2
    assert items[0]["id"] == 1
    assert items[1]["id"] == 2


@respx.mock
@pytest.mark.asyncio
async def test_paginate_single_page(connector):
    page = {"data": [{"id": 1}], "links": {}}
    respx.get(f"{BASE}/items").mock(return_value=httpx.Response(200, json=page))
    items = await connector.paginate("/items")
    assert len(items) == 1


# ── Default headers ──────────────────────────────────────────────────────


@respx.mock
@pytest.mark.asyncio
async def test_default_headers():
    conn = RestConnector(
        BASE,
        auth=HeaderAuth("Authorization", "Klaviyo-API-Key pk_123"),
        default_headers={"revision": "2026-01-15"},
    )
    route = respx.get(f"{BASE}/flows").mock(
        return_value=httpx.Response(200, json={"data": []})
    )
    await conn.get("/flows")
    assert route.calls[0].request.headers["revision"] == "2026-01-15"
    assert route.calls[0].request.headers["Authorization"] == "Klaviyo-API-Key pk_123"
