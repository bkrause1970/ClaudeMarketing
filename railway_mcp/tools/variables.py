"""Variable management tools."""

from __future__ import annotations

from railway_mcp import cli


async def list_variables(
    environment: str | None = None,
    service: str | None = None,
) -> str:
    """List environment variables for the linked project."""
    args = ["variables"]
    if environment:
        args += ["--environment", environment]
    if service:
        args += ["--service", service]

    result = await cli.run_command(args)
    if result.returncode != 0:
        return f"Failed to list variables: {result.stderr}"
    return result.stdout or "No variables set."


list_variables.__tool_meta__ = {
    "name": "list_variables",
    "title": "List Variables",
    "description": "List environment variables for the active environment.",
    "inputSchema": {
        "type": "object",
        "properties": {
            "environment": {"type": "string", "description": "Target environment."},
            "service": {"type": "string", "description": "Target service."},
        },
        "required": [],
    },
}


async def set_variables(
    variables: list[str],
    environment: str | None = None,
    service: str | None = None,
) -> str:
    """Set environment variables (KEY=VALUE pairs) for the active environment."""
    args = ["variables", "set"]
    for var in variables:
        args.append(var)
    if environment:
        args += ["--environment", environment]
    if service:
        args += ["--service", service]

    result = await cli.run_command(args)
    if result.returncode != 0:
        return (
            f"Failed to set variables: {result.stderr}\n"
            "Ensure variables are in KEY=VALUE format."
        )
    return f"Variables set successfully.\n{result.stdout}"


set_variables.__tool_meta__ = {
    "name": "set_variables",
    "title": "Set Variables",
    "description": "Set environment variables for the active environment.",
    "inputSchema": {
        "type": "object",
        "properties": {
            "variables": {
                "type": "array",
                "items": {"type": "string"},
                "description": "Variables as KEY=VALUE strings.",
            },
            "environment": {"type": "string", "description": "Target environment."},
            "service": {"type": "string", "description": "Target service."},
        },
        "required": ["variables"],
    },
}
