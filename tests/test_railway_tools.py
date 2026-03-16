"""Tests for Railway MCP tool functions."""

from __future__ import annotations

from unittest.mock import AsyncMock, patch

import pytest

from railway_mcp.cli import CLIResult
from railway_mcp.tools.projects import create_project_and_link, list_projects
from railway_mcp.tools.deployments import deploy, list_deployments
from railway_mcp.tools.environments import create_environment, link_environment
from railway_mcp.tools.services import link_service, list_services
from railway_mcp.tools.variables import list_variables, set_variables
from railway_mcp.tools.domains import generate_domain
from railway_mcp.tools.logs import get_logs
from railway_mcp.tools.status import check_railway_status
from railway_mcp.tools.templates import deploy_template


def _cli_ok(stdout: str = "ok") -> CLIResult:
    return CLIResult(stdout=stdout, stderr="", returncode=0)


def _cli_err(stderr: str = "error") -> CLIResult:
    return CLIResult(stdout="", stderr=stderr, returncode=1)


class TestCheckRailwayStatus:
    async def test_all_good(self):
        with patch("railway_mcp.tools.status.cli.get_cli_version", return_value="v4.9.1"), \
             patch("railway_mcp.tools.status.cli.check_auth", return_value="user@test.com"):
            result = await check_railway_status()
        assert "v4.9.1" in result
        assert "user@test.com" in result

    async def test_cli_missing(self):
        with patch("railway_mcp.tools.status.cli.get_cli_version", return_value=None):
            result = await check_railway_status()
        assert "not installed" in result

    async def test_not_logged_in(self):
        with patch("railway_mcp.tools.status.cli.get_cli_version", return_value="v4.9.1"), \
             patch("railway_mcp.tools.status.cli.check_auth", return_value=None):
            result = await check_railway_status()
        assert "not logged in" in result


class TestListProjects:
    async def test_success(self):
        with patch("railway_mcp.tools.projects.cli.run_command", return_value=_cli_ok("proj1\nproj2")):
            result = await list_projects()
        assert "proj1" in result

    async def test_failure(self):
        with patch("railway_mcp.tools.projects.cli.run_command", return_value=_cli_err("auth failed")):
            result = await list_projects()
        assert "Failed" in result


class TestCreateProjectAndLink:
    async def test_success(self):
        with patch("railway_mcp.tools.projects.cli.run_command", return_value=_cli_ok("created")):
            result = await create_project_and_link("my-proj")
        assert "my-proj" in result
        assert "created" in result

    async def test_failure(self):
        with patch("railway_mcp.tools.projects.cli.run_command", return_value=_cli_err("duplicate")):
            result = await create_project_and_link("my-proj")
        assert "Failed" in result


class TestDeploy:
    async def test_success(self):
        with patch("railway_mcp.tools.deployments.cli.run_command", return_value=_cli_ok("deployed")):
            result = await deploy()
        assert "successful" in result

    async def test_with_options(self):
        with patch("railway_mcp.tools.deployments.cli.run_command", return_value=_cli_ok()) as mock:
            await deploy(environment="staging", service="web")
        args = mock.call_args[0][0]
        assert "--environment" in args
        assert "staging" in args
        assert "--service" in args
        assert "web" in args


class TestEnvironments:
    async def test_create(self):
        with patch("railway_mcp.tools.environments.cli.run_command", return_value=_cli_ok()):
            result = await create_environment("staging")
        assert "staging" in result

    async def test_link(self):
        with patch("railway_mcp.tools.environments.cli.run_command", return_value=_cli_ok()):
            result = await link_environment("production")
        assert "production" in result


class TestServices:
    async def test_link(self):
        with patch("railway_mcp.tools.services.cli.run_command", return_value=_cli_ok()):
            result = await link_service("api")
        assert "api" in result

    async def test_list(self):
        with patch("railway_mcp.tools.services.cli.run_command", return_value=_cli_ok("svc1\nsvc2")):
            result = await list_services()
        assert "svc1" in result


class TestVariables:
    async def test_list(self):
        with patch("railway_mcp.tools.variables.cli.run_command", return_value=_cli_ok("KEY=val")):
            result = await list_variables()
        assert "KEY=val" in result

    async def test_set(self):
        with patch("railway_mcp.tools.variables.cli.run_command", return_value=_cli_ok()) as mock:
            result = await set_variables(["FOO=bar", "BAZ=qux"])
        assert "successfully" in result
        args = mock.call_args[0][0]
        assert "FOO=bar" in args
        assert "BAZ=qux" in args


class TestDomains:
    async def test_generate(self):
        with patch("railway_mcp.tools.domains.cli.run_command", return_value=_cli_ok("app.railway.app")):
            result = await generate_domain()
        assert "railway.app" in result


class TestLogs:
    async def test_deploy_logs(self):
        with patch("railway_mcp.tools.logs.cli.run_command", return_value=_cli_ok("log line 1")) as mock:
            result = await get_logs()
        assert "log line 1" in result
        args = mock.call_args[0][0]
        assert "--build" not in args

    async def test_build_logs(self):
        with patch("railway_mcp.tools.logs.cli.run_command", return_value=_cli_ok("building...")) as mock:
            result = await get_logs(log_type="build")
        args = mock.call_args[0][0]
        assert "--build" in args


class TestTemplates:
    async def test_deploy(self):
        with patch("railway_mcp.tools.templates.cli.run_command", return_value=_cli_ok()):
            result = await deploy_template("postgres")
        assert "postgres" in result


class TestToolMeta:
    """Verify every tool has valid __tool_meta__."""

    def test_all_tools_have_meta(self):
        from railway_mcp.tools import ALL_TOOLS

        for fn in ALL_TOOLS:
            meta = getattr(fn, "__tool_meta__", None)
            assert meta is not None, f"{fn.__name__} missing __tool_meta__"
            assert "name" in meta
            assert "description" in meta
            assert "inputSchema" in meta
