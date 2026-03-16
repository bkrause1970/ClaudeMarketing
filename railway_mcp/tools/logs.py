"""Log retrieval tools."""

from __future__ import annotations

from railway_mcp import cli


async def get_logs(
    log_type: str = "deploy",
    deployment_id: str | None = None,
    service: str | None = None,
    environment: str | None = None,
    lines: int | None = None,
    filter_term: str | None = None,
    json_output: bool = False,
) -> str:
    """Retrieve build or deployment logs."""
    args = ["logs"]

    if log_type == "build":
        args.append("--build")

    if deployment_id:
        args += ["--deployment", deployment_id]
    if service:
        args += ["--service", service]
    if environment:
        args += ["--environment", environment]
    if lines is not None:
        args += ["--lines", str(lines)]
    if filter_term:
        args += ["--filter", filter_term]
    if json_output:
        args.append("--json")

    result = await cli.run_command(args)
    if result.returncode != 0:
        return (
            f"Failed to retrieve logs: {result.stderr}\n"
            "Troubleshooting:\n"
            "- Verify the project is linked (`railway status`)\n"
            "- Check that the deployment exists\n"
            "- The --lines and --filter flags require Railway CLI v4.9.0+"
        )
    return result.stdout or "No logs available."


get_logs.__tool_meta__ = {
    "name": "get_logs",
    "title": "Get Logs",
    "description": "Retrieve build or deployment logs for the linked project.",
    "inputSchema": {
        "type": "object",
        "properties": {
            "log_type": {
                "type": "string",
                "enum": ["build", "deploy"],
                "description": "Type of logs to retrieve.",
                "default": "deploy",
            },
            "deployment_id": {
                "type": "string",
                "description": "Specific deployment ID (defaults to latest).",
            },
            "service": {"type": "string", "description": "Target service."},
            "environment": {"type": "string", "description": "Target environment."},
            "lines": {
                "type": "integer",
                "description": "Limit number of log lines (requires CLI v4.9.0+).",
            },
            "filter_term": {
                "type": "string",
                "description": "Filter term or attribute like @level:error (requires CLI v4.9.0+).",
            },
            "json_output": {
                "type": "boolean",
                "description": "Return structured JSON logs with timestamps.",
                "default": False,
            },
        },
        "required": [],
    },
}
