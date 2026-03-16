"""Template deployment tools."""

from __future__ import annotations

from railway_mcp import cli


async def deploy_template(template: str, workspace_path: str = ".") -> str:
    """Deploy a project from Railway's template library."""
    result = await cli.run_command(["init", "--template", template], cwd=workspace_path)
    if result.returncode != 0:
        return (
            f"Failed to deploy template: {result.stderr}\n"
            "Verify the template name is valid and you are authenticated."
        )
    return f"Template '{template}' deployed.\n{result.stdout}"


deploy_template.__tool_meta__ = {
    "name": "deploy_template",
    "title": "Deploy Template",
    "description": "Deploy a project from Railway's template library.",
    "inputSchema": {
        "type": "object",
        "properties": {
            "template": {
                "type": "string",
                "description": "Template name or URL from the Railway template library.",
            },
            "workspace_path": {
                "type": "string",
                "description": "Directory to deploy the template into.",
                "default": ".",
            },
        },
        "required": ["template"],
    },
}
