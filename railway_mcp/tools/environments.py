"""Environment management tools."""

from __future__ import annotations

from railway_mcp import cli


async def create_environment(name: str) -> str:
    """Create a new environment in the linked project."""
    result = await cli.run_command(["environment", "create", name])
    if result.returncode != 0:
        return (
            f"Failed to create environment: {result.stderr}\n"
            "Ensure you have a linked project and sufficient permissions."
        )
    return f"Environment '{name}' created.\n{result.stdout}"


create_environment.__tool_meta__ = {
    "name": "create_environment",
    "title": "Create Environment",
    "description": "Create a new environment in the linked Railway project.",
    "inputSchema": {
        "type": "object",
        "properties": {
            "name": {"type": "string", "description": "Name for the new environment."},
        },
        "required": ["name"],
    },
}


async def link_environment(environment: str) -> str:
    """Link the current directory to a specific environment."""
    result = await cli.run_command(["link", "--environment", environment])
    if result.returncode != 0:
        return f"Failed to link environment: {result.stderr}"
    return f"Linked to environment '{environment}'.\n{result.stdout}"


link_environment.__tool_meta__ = {
    "name": "link_environment",
    "title": "Link Environment",
    "description": "Link the current directory to a Railway environment.",
    "inputSchema": {
        "type": "object",
        "properties": {
            "environment": {"type": "string", "description": "Environment to link."},
        },
        "required": ["environment"],
    },
}
