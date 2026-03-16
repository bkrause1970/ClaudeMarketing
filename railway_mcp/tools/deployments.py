"""Deployment tools."""

from __future__ import annotations

from railway_mcp import cli


async def deploy(
    workspace_path: str = ".",
    environment: str | None = None,
    service: str | None = None,
) -> str:
    """Deploy the linked Railway project."""
    args = ["up"]
    if environment:
        args += ["--environment", environment]
    if service:
        args += ["--service", service]

    result = await cli.run_command(args, cwd=workspace_path)
    if result.returncode != 0:
        return (
            f"Deployment failed: {result.stderr}\n"
            "Troubleshooting:\n"
            "- Verify the project is linked (`railway status`)\n"
            "- Ensure the environment/service exists\n"
            "- Check deployment permissions"
        )
    return f"Deployment successful.\n{result.stdout}"


deploy.__tool_meta__ = {
    "name": "deploy",
    "title": "Deploy",
    "description": "Deploy the linked Railway project to the specified environment.",
    "inputSchema": {
        "type": "object",
        "properties": {
            "workspace_path": {
                "type": "string",
                "description": "Directory of the project to deploy.",
                "default": ".",
            },
            "environment": {
                "type": "string",
                "description": "Target environment name.",
            },
            "service": {
                "type": "string",
                "description": "Target service name.",
            },
        },
        "required": [],
    },
}


async def list_deployments(
    environment: str | None = None,
    service: str | None = None,
) -> str:
    """List recent deployments."""
    args = ["status"]
    if environment:
        args += ["--environment", environment]
    if service:
        args += ["--service", service]

    result = await cli.run_command(args)
    if result.returncode != 0:
        return f"Failed to list deployments: {result.stderr}"
    return result.stdout or "No deployments found."


list_deployments.__tool_meta__ = {
    "name": "list_deployments",
    "title": "List Deployments",
    "description": "List recent deployments for the linked project.",
    "inputSchema": {
        "type": "object",
        "properties": {
            "environment": {"type": "string", "description": "Filter by environment."},
            "service": {"type": "string", "description": "Filter by service."},
        },
        "required": [],
    },
}
