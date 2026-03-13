"""Data models for Klaviyo flow triggers."""

from __future__ import annotations

from typing import Any

from pydantic import BaseModel, Field


class TriggerFilter(BaseModel):
    """Conditions checked against the triggering event."""

    condition_groups: list[dict[str, Any]] = Field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        return {"condition_groups": self.condition_groups}


class BaseTrigger(BaseModel):
    """Base class for flow triggers."""

    type: str
    trigger_filter: TriggerFilter | None = None

    def to_dict(self) -> dict[str, Any]:
        d: dict[str, Any] = {"type": self.type}
        if self.trigger_filter:
            d["trigger_filter"] = self.trigger_filter.to_dict()
        return d


class MetricTrigger(BaseTrigger):
    """Trigger a flow when a specific metric event occurs.

    Args:
        metric_id: The Klaviyo metric ID (e.g. for *Placed Order*).
        trigger_filter: Optional filter on the triggering event.
    """

    type: str = "metric"
    metric_id: str = ""

    def to_dict(self) -> dict[str, Any]:
        d = super().to_dict()
        d["id"] = self.metric_id
        return d


class ListTrigger(BaseTrigger):
    """Trigger a flow when a profile is added to a list.

    Args:
        list_id: The Klaviyo list ID.
    """

    type: str = "list"
    list_id: str = ""

    def to_dict(self) -> dict[str, Any]:
        d = super().to_dict()
        d["id"] = self.list_id
        return d


class SegmentTrigger(BaseTrigger):
    """Trigger a flow when a profile enters a segment.

    Args:
        segment_id: The Klaviyo segment ID.
    """

    type: str = "segment"
    segment_id: str = ""

    def to_dict(self) -> dict[str, Any]:
        d = super().to_dict()
        d["id"] = self.segment_id
        return d


class DatePropertyTrigger(BaseTrigger):
    """Trigger a flow based on a date property on the profile (e.g. birthday).

    Args:
        property_name: Profile property name holding the date.
        offset_days: Days before (negative) or after (positive) the date to trigger.
    """

    type: str = "date-property"
    property_name: str = ""
    offset_days: int = 0

    def to_dict(self) -> dict[str, Any]:
        d = super().to_dict()
        d["property_name"] = self.property_name
        d["offset_days"] = self.offset_days
        return d
