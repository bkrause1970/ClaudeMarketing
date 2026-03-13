"""Data models for Klaviyo flows."""

from __future__ import annotations

from enum import Enum
from typing import Any

from pydantic import BaseModel, Field

from klaviyo_flows.models.actions import BaseAction
from klaviyo_flows.models.triggers import BaseTrigger


class FlowStatus(str, Enum):
    DRAFT = "draft"
    MANUAL = "manual"
    LIVE = "live"


class FlowTriggerType(str, Enum):
    METRIC = "metric"
    LIST = "list"
    SEGMENT = "segment"
    DATE_PROPERTY = "date-property"


class FlowDefinition(BaseModel):
    """The definition payload that describes a flow's trigger, filters, and actions."""

    triggers: list[BaseTrigger] = Field(default_factory=list)
    profile_filter: dict[str, Any] | None = None
    actions: list[BaseAction] = Field(default_factory=list)
    entry_action_id: str | None = None

    def to_dict(self) -> dict[str, Any]:
        d: dict[str, Any] = {
            "triggers": [t.to_dict() for t in self.triggers],
            "actions": [a.to_dict() for a in self.actions],
        }
        if self.profile_filter is not None:
            d["profile_filter"] = self.profile_filter
        if self.entry_action_id is not None:
            d["entry_action_id"] = self.entry_action_id
        return d


class Flow(BaseModel):
    """A Klaviyo flow resource."""

    name: str
    status: FlowStatus = FlowStatus.DRAFT
    definition: FlowDefinition = Field(default_factory=FlowDefinition)

    def to_payload(self) -> dict[str, Any]:
        """Serialize to a JSON:API request body suitable for ``POST /api/flows``."""
        return {
            "data": {
                "type": "flow",
                "attributes": {
                    "name": self.name,
                    "status": self.status.value,
                    "definition": self.definition.to_dict(),
                },
            }
        }

    @classmethod
    def from_response(cls, data: dict[str, Any]) -> Flow:
        """Parse a flow from an API response ``data`` object."""
        attrs = data.get("attributes", {})
        return cls(
            name=attrs.get("name", ""),
            status=FlowStatus(attrs.get("status", "draft")),
        )
