"""Service management tools."""

from __future__ import annotations

from railway_mcp import cli


async def link_service(service: str) -> str:
    """Link the current directory to a specific service."""
    result = await cli.run_command(["link", "--service", service])
    if result.returncode != 0:
        return f"Failed to link service: {result.stderr}"
    return f"Linked to service '{service}'.\n{result.stdout}"


link_service.__tool_meta__ = {
    "name": "link_service",
    "title": "Link Service",
    "description": "Link the current directory to a Railway service.",
    "inputSchema": {
        "type": "object",
        "properties": {
            "service": {"type": "string", "description": "Service name to link."},
        },
        "required": ["service"],
    },
}


async def list_services() -> str:
    """List services in the linked project."""
    result = await cli.run_command(["service", "list"])
    if result.returncode != 0:
        return f"Failed to list services: {result.stderr}"
    return result.stdout or "No services found."


list_services.__tool_meta__ = {
    "name": "list_services",
    "title": "List Services",
    "description": "List services in the linked Railway project.",
    "inputSchema": {"type": "object", "properties": {}, "required": []},
}
