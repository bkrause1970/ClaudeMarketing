"""Thin wrapper around the Railway CLI binary."""

from __future__ import annotations

import asyncio
import json
import shutil
from dataclasses import dataclass
from typing import Any


class RailwayCLIError(Exception):
    """Raised when a Railway CLI command fails."""

    def __init__(self, command: str, stderr: str, returncode: int) -> None:
        self.command = command
        self.stderr = stderr
        self.returncode = returncode
        super().__init__(f"railway {command} exited {returncode}: {stderr}")


@dataclass(frozen=True)
class CLIResult:
    stdout: str
    stderr: str
    returncode: int


async def run_command(
    args: list[str],
    *,
    cwd: str | None = None,
) -> CLIResult:
    """Execute ``railway <args>`` and return the result."""
    railway_bin = shutil.which("railway")
    if railway_bin is None:
        raise RailwayCLIError(
            " ".join(args),
            "Railway CLI not found. Install it: https://docs.railway.com/guides/cli",
            127,
        )

    proc = await asyncio.create_subprocess_exec(
        railway_bin,
        *args,
        stdout=asyncio.subprocess.PIPE,
        stderr=asyncio.subprocess.PIPE,
        cwd=cwd,
    )
    stdout_bytes, stderr_bytes = await proc.communicate()
    return CLIResult(
        stdout=stdout_bytes.decode().strip(),
        stderr=stderr_bytes.decode().strip(),
        returncode=proc.returncode or 0,
    )


async def run_json_command(
    args: list[str],
    *,
    cwd: str | None = None,
) -> Any:
    """Execute a Railway CLI command and parse its stdout as JSON."""
    result = await run_command([*args, "--json"], cwd=cwd)
    if result.returncode != 0:
        raise RailwayCLIError(" ".join(args), result.stderr, result.returncode)
    return json.loads(result.stdout)


async def get_cli_version() -> str | None:
    """Return the installed Railway CLI version string, or *None*."""
    try:
        result = await run_command(["--version"])
        return result.stdout if result.returncode == 0 else None
    except RailwayCLIError:
        return None


async def check_auth() -> str | None:
    """Return the authenticated user/email, or *None* if not logged in."""
    try:
        result = await run_command(["whoami"])
        return result.stdout if result.returncode == 0 else None
    except RailwayCLIError:
        return None
