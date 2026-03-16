"""Tests for the MCP server wiring."""

from __future__ import annotations

from unittest.mock import patch

import pytest

from railway_mcp.server import create_server
from railway_mcp.tools import ALL_TOOLS


class TestCreateServer:
    def test_creates_server(self):
        server = create_server()
        assert server is not None
        assert server.name == "railway-mcp-server"

    def test_all_tools_registered(self):
        """Verify every tool in ALL_TOOLS has valid metadata for registration."""
        for fn in ALL_TOOLS:
            meta = getattr(fn, "__tool_meta__", None)
            assert meta is not None, f"{fn.__name__} missing __tool_meta__"
            assert "name" in meta
            assert "description" in meta
            assert "inputSchema" in meta

    def test_tool_count(self):
        assert len(ALL_TOOLS) == 14

    def test_unique_tool_names(self):
        names = [fn.__tool_meta__["name"] for fn in ALL_TOOLS]
        assert len(names) == len(set(names)), "Duplicate tool names found"
