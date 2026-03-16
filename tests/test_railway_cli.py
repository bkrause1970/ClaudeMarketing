"""Tests for the Railway CLI wrapper."""

from __future__ import annotations

import asyncio
from unittest.mock import AsyncMock, patch

import pytest

from railway_mcp.cli import (
    CLIResult,
    RailwayCLIError,
    check_auth,
    get_cli_version,
    run_command,
)


def _make_process(stdout: str = "", stderr: str = "", returncode: int = 0):
    """Create a mock async subprocess."""
    proc = AsyncMock()
    proc.communicate.return_value = (stdout.encode(), stderr.encode())
    proc.returncode = returncode
    return proc


class TestRunCommand:
    async def test_successful_command(self):
        proc = _make_process(stdout="project-abc")
        with patch("railway_mcp.cli.shutil.which", return_value="/usr/bin/railway"), \
             patch("railway_mcp.cli.asyncio.create_subprocess_exec", return_value=proc):
            result = await run_command(["status"])
        assert result.stdout == "project-abc"
        assert result.returncode == 0

    async def test_command_failure(self):
        proc = _make_process(stderr="not linked", returncode=1)
        with patch("railway_mcp.cli.shutil.which", return_value="/usr/bin/railway"), \
             patch("railway_mcp.cli.asyncio.create_subprocess_exec", return_value=proc):
            result = await run_command(["status"])
        assert result.returncode == 1
        assert "not linked" in result.stderr

    async def test_cli_not_found(self):
        with patch("railway_mcp.cli.shutil.which", return_value=None):
            with pytest.raises(RailwayCLIError, match="not found"):
                await run_command(["status"])


class TestGetCliVersion:
    async def test_returns_version(self):
        proc = _make_process(stdout="Railway CLI v4.9.1")
        with patch("railway_mcp.cli.shutil.which", return_value="/usr/bin/railway"), \
             patch("railway_mcp.cli.asyncio.create_subprocess_exec", return_value=proc):
            version = await get_cli_version()
        assert version == "Railway CLI v4.9.1"

    async def test_returns_none_on_error(self):
        with patch("railway_mcp.cli.shutil.which", return_value=None):
            version = await get_cli_version()
        assert version is None


class TestCheckAuth:
    async def test_authenticated(self):
        proc = _make_process(stdout="user@example.com")
        with patch("railway_mcp.cli.shutil.which", return_value="/usr/bin/railway"), \
             patch("railway_mcp.cli.asyncio.create_subprocess_exec", return_value=proc):
            user = await check_auth()
        assert user == "user@example.com"

    async def test_not_authenticated(self):
        proc = _make_process(stderr="not logged in", returncode=1)
        with patch("railway_mcp.cli.shutil.which", return_value="/usr/bin/railway"), \
             patch("railway_mcp.cli.asyncio.create_subprocess_exec", return_value=proc):
            user = await check_auth()
        assert user is None
