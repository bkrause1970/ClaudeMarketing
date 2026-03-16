"""MCP server that exposes Railway CLI tools over the Model Context Protocol."""

from __future__ import annotations

import inspect
import json
from typing import Any

from mcp.server import Server
from mcp.types import TextContent, Tool

from railway_mcp.tools import ALL_TOOLS


def create_server() -> Server:
    """Build and return a configured MCP :class:`Server`."""
    server = Server("railway-mcp-server")

    _tool_map: dict[str, Any] = {}
    for fn in ALL_TOOLS:
        meta = getattr(fn, "__tool_meta__", None)
        if meta is None:
            continue
        _tool_map[meta["name"]] = fn

    @server.list_tools()
    async def list_tools() -> list[Tool]:
        tools: list[Tool] = []
        for fn in ALL_TOOLS:
            meta = getattr(fn, "__tool_meta__", None)
            if meta is None:
                continue
            tools.append(
                Tool(
                    name=meta["name"],
                    description=meta.get("description", ""),
                    inputSchema=meta.get("inputSchema", {"type": "object", "properties": {}}),
                )
            )
        return tools

    @server.call_tool()
    async def call_tool(name: str, arguments: dict[str, Any] | None) -> list[TextContent]:
        fn = _tool_map.get(name)
        if fn is None:
            return [TextContent(type="text", text=f"Unknown tool: {name}")]

        kwargs = arguments or {}
        # Map schema parameter names to Python parameter names
        sig = inspect.signature(fn)
        filtered = {k: v for k, v in kwargs.items() if k in sig.parameters}

        result = await fn(**filtered)
        if not isinstance(result, str):
            result = json.dumps(result, indent=2)

        return [TextContent(type="text", text=result)]

    return server
