"""Core HTTP client for the Klaviyo Flows API."""

from __future__ import annotations

import asyncio
import time
from typing import Any

import httpx

_BASE_URL = "https://a.klaviyo.com/api"
_DEFAULT_REVISION = "2026-01-15"


class RateLimitError(Exception):
    """Raised when a Klaviyo rate limit is hit."""

    def __init__(self, retry_after: float | None = None) -> None:
        self.retry_after = retry_after
        super().__init__(f"Rate limited. Retry after {retry_after}s" if retry_after else "Rate limited.")


class KlaviyoAPIError(Exception):
    """Raised for non-2xx responses from the Klaviyo API."""

    def __init__(self, status_code: int, body: Any) -> None:
        self.status_code = status_code
        self.body = body
        super().__init__(f"Klaviyo API error {status_code}: {body}")


class KlaviyoFlowsClient:
    """Client for interacting with the Klaviyo Flows API.

    Args:
        api_key: Your Klaviyo private API key.
        revision: API revision string (default: ``2026-01-15``).
        max_retries: Number of retries on 429 rate-limit responses.
        timeout: Request timeout in seconds.
    """

    def __init__(
        self,
        api_key: str,
        *,
        revision: str = _DEFAULT_REVISION,
        max_retries: int = 3,
        timeout: float = 30.0,
    ) -> None:
        self._api_key = api_key
        self._revision = revision
        self._max_retries = max_retries
        self._client = httpx.AsyncClient(
            base_url=_BASE_URL,
            headers={
                "Authorization": f"Klaviyo-API-Key {api_key}",
                "revision": revision,
                "Accept": "application/vnd.api+json",
                "Content-Type": "application/vnd.api+json",
            },
            timeout=timeout,
        )

    async def close(self) -> None:
        await self._client.aclose()

    async def __aenter__(self) -> KlaviyoFlowsClient:
        return self

    async def __aexit__(self, *exc: object) -> None:
        await self.close()

    # -- Low-level request helpers ------------------------------------------

    async def _request(self, method: str, path: str, **kwargs: Any) -> Any:
        """Execute an HTTP request with automatic rate-limit retry."""
        for attempt in range(self._max_retries + 1):
            resp = await self._client.request(method, path, **kwargs)

            if resp.status_code == 429:
                retry_after = float(resp.headers.get("Retry-After", 1))
                if attempt < self._max_retries:
                    await asyncio.sleep(retry_after)
                    continue
                raise RateLimitError(retry_after)

            if resp.status_code == 204:
                return None

            if resp.status_code >= 400:
                raise KlaviyoAPIError(resp.status_code, resp.json())

            return resp.json()

        raise RateLimitError()  # pragma: no cover

    async def _get(self, path: str, params: dict[str, Any] | None = None) -> Any:
        return await self._request("GET", path, params=params)

    async def _post(self, path: str, json: Any) -> Any:
        return await self._request("POST", path, content=_encode_json(json))

    async def _patch(self, path: str, json: Any) -> Any:
        return await self._request("PATCH", path, content=_encode_json(json))

    async def _delete(self, path: str) -> None:
        await self._request("DELETE", path)

    # ── Flows ─────────────────────────────────────────────────────────────

    async def create_flow(self, payload: dict[str, Any]) -> dict[str, Any]:
        """Create a new flow.

        ``payload`` must be a JSON:API document with ``data.type = "flow"``.
        See :class:`FlowBuilder` for a convenient way to build payloads.

        Rate limit: Burst 1/s · Steady 15/m · Daily 100/d
        """
        return await self._post("/flows", payload)

    async def get_flow(
        self,
        flow_id: str,
        *,
        include_definition: bool = False,
        fields: list[str] | None = None,
        include: list[str] | None = None,
    ) -> dict[str, Any]:
        """Get a single flow by ID.

        Args:
            flow_id: The flow ID.
            include_definition: If True, requests the ``definition`` additional field.
            fields: Optional list of flow fields to return.
            include: Optional list of related resources to include (e.g. ``flow-actions``).
        """
        params: dict[str, Any] = {}
        if include_definition:
            params["additional-fields[flow]"] = "definition"
        if fields:
            params["fields[flow]"] = ",".join(fields)
        if include:
            params["include"] = ",".join(include)
        return await self._get(f"/flows/{flow_id}", params or None)

    async def list_flows(
        self,
        *,
        filter: str | None = None,
        sort: str | None = None,
        fields: list[str] | None = None,
        include: list[str] | None = None,
        page_size: int | None = None,
        page_cursor: str | None = None,
    ) -> dict[str, Any]:
        """List all flows with optional filtering, sorting, and pagination.

        Returns up to 50 flows per page. Use ``page_cursor`` from
        ``response["links"]["next"]`` for pagination.

        Rate limit: Burst 3/s · Steady 60/m
        """
        params: dict[str, Any] = {}
        if filter:
            params["filter"] = filter
        if sort:
            params["sort"] = sort
        if fields:
            params["fields[flow]"] = ",".join(fields)
        if include:
            params["include"] = ",".join(include)
        if page_size:
            params["page[size]"] = page_size
        if page_cursor:
            params["page[cursor]"] = page_cursor
        return await self._get("/flows", params or None)

    async def update_flow_status(self, flow_id: str, status: str) -> dict[str, Any]:
        """Update the status of a flow (and all its actions).

        Args:
            flow_id: The flow ID.
            status: One of ``"draft"``, ``"manual"``, or ``"live"``.

        Rate limit: Burst 3/s · Steady 60/m
        """
        payload = {
            "data": {
                "type": "flow",
                "id": flow_id,
                "attributes": {"status": status},
            }
        }
        return await self._patch(f"/flows/{flow_id}", payload)

    async def delete_flow(self, flow_id: str) -> None:
        """Delete a flow by ID.

        Rate limit: Burst 3/s · Steady 60/m
        """
        await self._delete(f"/flows/{flow_id}")

    # ── Flow Actions ──────────────────────────────────────────────────────

    async def get_flow_action(self, action_id: str) -> dict[str, Any]:
        """Get a single flow action by ID."""
        return await self._get(f"/flow-actions/{action_id}")

    async def get_actions_for_flow(
        self,
        flow_id: str,
        *,
        sort: str | None = None,
        page_cursor: str | None = None,
    ) -> dict[str, Any]:
        """Get all flow actions for a flow (paginated, max 50 per page)."""
        params: dict[str, Any] = {}
        if sort:
            params["sort"] = sort
        if page_cursor:
            params["page[cursor]"] = page_cursor
        return await self._get(f"/flows/{flow_id}/flow-actions", params or None)

    async def update_flow_action(self, action_id: str, payload: dict[str, Any]) -> dict[str, Any]:
        """Update a flow action (including message content).

        Rate limit: Burst 3/s · Steady 60/m
        """
        return await self._patch(f"/flow-actions/{action_id}", payload)

    # ── Flow Messages ─────────────────────────────────────────────────────

    async def get_flow_message(self, message_id: str) -> dict[str, Any]:
        """Get a single flow message by ID."""
        return await self._get(f"/flow-messages/{message_id}")

    async def get_messages_for_action(
        self,
        action_id: str,
        *,
        page_cursor: str | None = None,
    ) -> dict[str, Any]:
        """Get all messages for a flow action (paginated, max 50 per page)."""
        params: dict[str, Any] = {}
        if page_cursor:
            params["page[cursor]"] = page_cursor
        return await self._get(f"/flow-actions/{action_id}/flow-messages", params or None)

    async def get_action_for_message(self, message_id: str) -> dict[str, Any]:
        """Get the flow action that owns a given flow message."""
        return await self._get(f"/flow-messages/{message_id}/flow-action")

    # ── Relationship helpers ──────────────────────────────────────────────

    async def get_flow_action_ids(self, flow_id: str) -> dict[str, Any]:
        """Get flow-action relationship IDs for a flow."""
        return await self._get(f"/flows/{flow_id}/relationships/flow-actions")

    async def get_flow_message_ids(self, action_id: str) -> dict[str, Any]:
        """Get flow-message relationship IDs for a flow action."""
        return await self._get(f"/flow-actions/{action_id}/relationships/flow-messages")

    # ── Trigger-related lookups ───────────────────────────────────────────

    async def get_flows_triggered_by_segment(self, segment_id: str) -> dict[str, Any]:
        """Get all flows where the given segment is used as a trigger."""
        return await self._get(f"/segments/{segment_id}/flow-triggers")

    # ── Pagination helper ─────────────────────────────────────────────────

    async def paginate(self, first_page: dict[str, Any]) -> list[dict[str, Any]]:
        """Collect all items across paginated responses.

        Pass the result of any list endpoint (e.g. ``list_flows``) as
        ``first_page`` and this will follow ``links.next`` until exhausted.
        """
        items = list(first_page.get("data", []))
        page = first_page
        while page.get("links", {}).get("next"):
            next_url: str = page["links"]["next"]
            # next_url is a full URL; extract the path + query
            path = next_url.split("/api", 1)[-1]
            page = await self._get(path)
            items.extend(page.get("data", []))
        return items


def _encode_json(obj: Any) -> bytes:
    """Encode a dict to JSON bytes using the stdlib (avoids double-encoding)."""
    import json

    return json.dumps(obj).encode()
