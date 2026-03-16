"""Check Railway CLI status and authentication."""

from __future__ import annotations

from railway_mcp import cli


async def check_railway_status() -> str:
    """Check Railway CLI installation and authentication status.

    Returns a human-readable status message.
    """
    version = await cli.get_cli_version()
    if version is None:
        return (
            "Railway CLI is not installed.\n"
            "Install it: https://docs.railway.com/guides/cli"
        )

    user = await cli.check_auth()
    if user is None:
        return (
            f"Railway CLI {version} is installed but you are not logged in.\n"
            "Run `railway login` to authenticate."
        )

    return f"Railway CLI {version}\nAuthenticated as: {user}"


check_railway_status.__tool_meta__ = {
    "name": "check_railway_status",
    "title": "Check Railway Status",
    "description": "Check Railway CLI installation and authentication status.",
    "inputSchema": {"type": "object", "properties": {}, "required": []},
}
