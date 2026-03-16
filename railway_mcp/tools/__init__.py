"""Railway MCP tool definitions."""

from railway_mcp.tools.projects import (
    create_project_and_link,
    list_projects,
)
from railway_mcp.tools.deployments import (
    deploy,
    list_deployments,
)
from railway_mcp.tools.environments import (
    create_environment,
    link_environment,
)
from railway_mcp.tools.services import (
    link_service,
    list_services,
)
from railway_mcp.tools.variables import (
    list_variables,
    set_variables,
)
from railway_mcp.tools.domains import generate_domain
from railway_mcp.tools.logs import get_logs
from railway_mcp.tools.status import check_railway_status
from railway_mcp.tools.templates import deploy_template

ALL_TOOLS = [
    check_railway_status,
    list_projects,
    create_project_and_link,
    deploy,
    deploy_template,
    list_deployments,
    create_environment,
    link_environment,
    link_service,
    list_services,
    list_variables,
    set_variables,
    generate_domain,
    get_logs,
]

__all__ = ["ALL_TOOLS"]
