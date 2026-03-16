"""Domain management tools."""

from __future__ import annotations

from railway_mcp import cli


async def generate_domain(
    environment: str | None = None,
    service: str | None = None,
) -> str:
    """Generate a railway.app domain for the linked service."""
    args = ["domain"]
    if environment:
        args += ["--environment", environment]
    if service:
        args += ["--service", service]

    result = await cli.run_command(args)
    if result.returncode != 0:
        return f"Failed to generate domain: {result.stderr}"
    return f"Domain generated.\n{result.stdout}"


generate_domain.__tool_meta__ = {
    "name": "generate_domain",
    "title": "Generate Domain",
    "description": "Generate a railway.app domain for the linked service.",
    "inputSchema": {
        "type": "object",
        "properties": {
            "environment": {"type": "string", "description": "Target environment."},
            "service": {"type": "string", "description": "Target service."},
        },
        "required": [],
    },
}
