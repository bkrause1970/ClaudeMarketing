"""Generic REST connector for calling external APIs.

This module provides a configurable, reusable HTTP client that can be pointed
at any REST API. It supports pluggable authentication, automatic retries with
backoff, response parsing, and both sync and async usage.

Example usage::

    # Bearer token auth
    connector = RestConnector(
        base_url="https://api.example.com/v1",
        auth=BearerAuth("my-token"),
    )
    async with connector:
        users = await connector.get("/users", params={"active": "true"})
        new_user = await connector.post("/users", json={"name": "Alice"})

    # API-key auth (header-based)
    connector = RestConnector(
        base_url="https://a.klaviyo.com/api",
        auth=HeaderAuth("Authorization", "Klaviyo-API-Key pk_abc123"),
        default_headers={"revision": "2026-01-15"},
    )

    # Basic auth
    connector = RestConnector(
        base_url="https://api.example.com",
        auth=BasicAuth("user", "pass"),
    )
"""

from __future__ import annotations

import asyncio
import base64
import json
from enum import Enum
from typing import Any, Protocol

import httpx


# ── Authentication strategies ────────────────────────────────────────────


class AuthStrategy(Protocol):
    """Protocol for pluggable authentication."""

    def apply(self, headers: dict[str, str]) -> dict[str, str]:
        """Return headers with authentication applied."""
        ...


class NoAuth:
    """No authentication."""

    def apply(self, headers: dict[str, str]) -> dict[str, str]:
        return headers


class BearerAuth:
    """Bearer token authentication.

    Args:
        token: The bearer token string.
    """

    def __init__(self, token: str) -> None:
        self.token = token

    def apply(self, headers: dict[str, str]) -> dict[str, str]:
        headers["Authorization"] = f"Bearer {self.token}"
        return headers


class HeaderAuth:
    """Custom header-based authentication.

    Use this for APIs that expect an API key in a specific header, e.g.
    ``X-API-Key: abc123`` or ``Authorization: Klaviyo-API-Key pk_xxx``.

    Args:
        header_name: The HTTP header name.
        header_value: The header value.
    """

    def __init__(self, header_name: str, header_value: str) -> None:
        self.header_name = header_name
        self.header_value = header_value

    def apply(self, headers: dict[str, str]) -> dict[str, str]:
        headers[self.header_name] = self.header_value
        return headers


class BasicAuth:
    """HTTP Basic authentication.

    Args:
        username: The username.
        password: The password.
    """

    def __init__(self, username: str, password: str) -> None:
        self._encoded = base64.b64encode(f"{username}:{password}".encode()).decode()

    def apply(self, headers: dict[str, str]) -> dict[str, str]:
        headers["Authorization"] = f"Basic {self._encoded}"
        return headers


class QueryParamAuth:
    """Authentication via query parameter (e.g. ``?api_key=abc``).

    Args:
        param_name: The query parameter name.
        param_value: The query parameter value.
    """

    def __init__(self, param_name: str, param_value: str) -> None:
        self.param_name = param_name
        self.param_value = param_value

    def apply(self, headers: dict[str, str]) -> dict[str, str]:
        # Query params are handled separately in the connector.
        return headers


# ── Content types ────────────────────────────────────────────────────────


class ContentType(str, Enum):
    JSON = "application/json"
    JSON_API = "application/vnd.api+json"
    FORM = "application/x-www-form-urlencoded"


# ── Errors ───────────────────────────────────────────────────────────────


class ConnectorError(Exception):
    """Base error for REST connector."""


class HTTPError(ConnectorError):
    """Raised for non-2xx responses."""

    def __init__(self, status_code: int, body: Any, headers: dict[str, str] | None = None) -> None:
        self.status_code = status_code
        self.body = body
        self.headers = headers or {}
        super().__init__(f"HTTP {status_code}: {body}")


class RateLimitedError(ConnectorError):
    """Raised when retries are exhausted after rate limiting."""

    def __init__(self, retry_after: float | None = None) -> None:
        self.retry_after = retry_after
        super().__init__(f"Rate limited. Retry after {retry_after}s" if retry_after else "Rate limited.")


# ── The connector ────────────────────────────────────────────────────────


class RestConnector:
    """A generic, configurable REST API connector.

    Args:
        base_url: The base URL for all requests (e.g. ``https://api.example.com/v1``).
        auth: An authentication strategy. Defaults to :class:`NoAuth`.
        default_headers: Extra headers sent with every request.
        content_type: Default content type for request/response.
        max_retries: Number of retries on 429 (rate-limit) responses.
        backoff_base: Base delay in seconds for exponential backoff.
        timeout: Request timeout in seconds.
        raise_for_status: If True (default), raise :class:`HTTPError` on 4xx/5xx.
    """

    def __init__(
        self,
        base_url: str,
        *,
        auth: AuthStrategy | None = None,
        default_headers: dict[str, str] | None = None,
        content_type: ContentType = ContentType.JSON,
        max_retries: int = 3,
        backoff_base: float = 1.0,
        timeout: float = 30.0,
        raise_for_status: bool = True,
    ) -> None:
        self._base_url = base_url.rstrip("/")
        self._auth: AuthStrategy = auth or NoAuth()
        self._default_headers = default_headers or {}
        self._content_type = content_type
        self._max_retries = max_retries
        self._backoff_base = backoff_base
        self._timeout = timeout
        self._raise_for_status = raise_for_status
        self._client: httpx.AsyncClient | None = None

    def _build_headers(self) -> dict[str, str]:
        headers = {
            "Accept": self._content_type.value,
            "Content-Type": self._content_type.value,
        }
        headers.update(self._default_headers)
        return self._auth.apply(headers)

    def _build_client(self) -> httpx.AsyncClient:
        return httpx.AsyncClient(
            base_url=self._base_url,
            headers=self._build_headers(),
            timeout=self._timeout,
        )

    @property
    def client(self) -> httpx.AsyncClient:
        if self._client is None:
            self._client = self._build_client()
        return self._client

    async def close(self) -> None:
        if self._client is not None:
            await self._client.aclose()
            self._client = None

    async def __aenter__(self) -> RestConnector:
        _ = self.client  # ensure client is created
        return self

    async def __aexit__(self, *exc: object) -> None:
        await self.close()

    # ── Core request method ──────────────────────────────────────────────

    async def request(
        self,
        method: str,
        path: str,
        *,
        params: dict[str, Any] | None = None,
        json: Any = None,
        data: Any = None,
        headers: dict[str, str] | None = None,
    ) -> Any:
        """Execute an HTTP request with automatic rate-limit retry.

        Args:
            method: HTTP method (GET, POST, PUT, PATCH, DELETE).
            path: URL path appended to base_url.
            params: Query parameters.
            json: JSON-serializable body (for POST/PUT/PATCH).
            data: Form-encoded body data.
            headers: Per-request header overrides.

        Returns:
            Parsed JSON response, or None for 204 No Content.

        Raises:
            HTTPError: On non-2xx responses (if raise_for_status is True).
            RateLimitedError: When retries are exhausted after 429s.
        """
        # Inject query-param auth if applicable
        if isinstance(self._auth, QueryParamAuth):
            params = dict(params or {})
            params[self._auth.param_name] = self._auth.param_value

        kwargs: dict[str, Any] = {}
        if params:
            kwargs["params"] = params
        if json is not None:
            kwargs["content"] = _encode_json(json)
        if data is not None:
            kwargs["data"] = data
        if headers:
            kwargs["headers"] = headers

        for attempt in range(self._max_retries + 1):
            resp = await self.client.request(method, path, **kwargs)

            if resp.status_code == 429:
                retry_after = float(resp.headers.get("Retry-After", self._backoff_base))
                if attempt < self._max_retries:
                    wait = max(retry_after, self._backoff_base * (2**attempt))
                    await asyncio.sleep(wait)
                    continue
                raise RateLimitedError(retry_after)

            if resp.status_code == 204:
                return None

            if resp.status_code >= 400 and self._raise_for_status:
                body = _safe_json(resp)
                raise HTTPError(
                    resp.status_code,
                    body,
                    dict(resp.headers),
                )

            return _safe_json(resp)

        raise RateLimitedError()  # pragma: no cover

    # ── Convenience methods ──────────────────────────────────────────────

    async def get(self, path: str, *, params: dict[str, Any] | None = None, **kwargs: Any) -> Any:
        return await self.request("GET", path, params=params, **kwargs)

    async def post(self, path: str, *, json: Any = None, data: Any = None, **kwargs: Any) -> Any:
        return await self.request("POST", path, json=json, data=data, **kwargs)

    async def put(self, path: str, *, json: Any = None, **kwargs: Any) -> Any:
        return await self.request("PUT", path, json=json, **kwargs)

    async def patch(self, path: str, *, json: Any = None, **kwargs: Any) -> Any:
        return await self.request("PATCH", path, json=json, **kwargs)

    async def delete(self, path: str, **kwargs: Any) -> Any:
        return await self.request("DELETE", path, **kwargs)

    # ── Pagination helper ────────────────────────────────────────────────

    async def paginate(
        self,
        path: str,
        *,
        params: dict[str, Any] | None = None,
        data_key: str = "data",
        next_key: str = "links.next",
        cursor_param: str = "page[cursor]",
    ) -> list[Any]:
        """Collect all items across paginated responses.

        Works with cursor-based pagination (common in JSON:API, Klaviyo, Stripe, etc.).

        Args:
            path: The initial endpoint path.
            params: Initial query parameters.
            data_key: Dot-notation key to the items array in the response.
            next_key: Dot-notation key to the next-page URL or cursor.
            cursor_param: Query parameter name for the cursor value.
        """
        items: list[Any] = []
        current_params = dict(params or {})

        while True:
            page = await self.get(path, params=current_params or None)
            page_items = _nested_get(page, data_key)
            if isinstance(page_items, list):
                items.extend(page_items)

            next_val = _nested_get(page, next_key)
            if not next_val:
                break

            # If next_val is a full URL, extract cursor from it
            if isinstance(next_val, str) and next_val.startswith("http"):
                from urllib.parse import parse_qs, urlparse

                parsed = urlparse(next_val)
                cursor_values = parse_qs(parsed.query).get(cursor_param, [])
                if not cursor_values:
                    break
                current_params[cursor_param] = cursor_values[0]
            else:
                current_params[cursor_param] = next_val

        return items


# ── Helpers ──────────────────────────────────────────────────────────────


def _encode_json(obj: Any) -> bytes:
    return json.dumps(obj).encode()


def _safe_json(resp: httpx.Response) -> Any:
    try:
        return resp.json()
    except Exception:
        return resp.text


def _nested_get(obj: Any, dotted_key: str) -> Any:
    """Retrieve a value from a nested dict using dot notation."""
    keys = dotted_key.split(".")
    current = obj
    for key in keys:
        if isinstance(current, dict):
            current = current.get(key)
        else:
            return None
    return current
