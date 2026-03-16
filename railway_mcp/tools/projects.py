"""Project management tools."""

from __future__ import annotations

from railway_mcp import cli


async def list_projects() -> str:
    """List all Railway projects for the authenticated user."""
    result = await cli.run_command(["list"])
    if result.returncode != 0:
        return f"Failed to list projects: {result.stderr}\nEnsure you are logged in with `railway login`."
    return result.stdout or "No projects found."


list_projects.__tool_meta__ = {
    "name": "list_projects",
    "title": "List Projects",
    "description": "List all Railway projects for the authenticated user.",
    "inputSchema": {"type": "object", "properties": {}, "required": []},
}


async def create_project_and_link(project_name: str, workspace_path: str = ".") -> str:
    """Create a new Railway project and link it to the given directory."""
    result = await cli.run_command(["init", "--name", project_name], cwd=workspace_path)
    if result.returncode != 0:
        return (
            f"Failed to create project: {result.stderr}\n"
            "Troubleshooting:\n"
            "- Verify Railway CLI authentication (`railway login`)\n"
            "- Ensure the project name is unique and valid\n"
            "- Check your permissions"
        )
    return f"Project '{project_name}' created and linked to {workspace_path}.\n{result.stdout}"


create_project_and_link.__tool_meta__ = {
    "name": "create_project_and_link",
    "title": "Create Project and Link",
    "description": "Create a new Railway project and link it to a directory.",
    "inputSchema": {
        "type": "object",
        "properties": {
            "project_name": {"type": "string", "description": "Name for the new project."},
            "workspace_path": {
                "type": "string",
                "description": "Directory to link the project to.",
                "default": ".",
            },
        },
        "required": ["project_name"],
    },
}
