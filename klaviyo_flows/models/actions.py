"""Data models for Klaviyo flow actions."""

from __future__ import annotations

import uuid
from enum import Enum
from typing import Any

from pydantic import BaseModel, Field


class ActionType(str, Enum):
    TIME_DELAY = "time-delay"
    SEND_EMAIL = "send-email"
    SEND_SMS = "send-sms"
    CONDITIONAL_SPLIT = "conditional-split"
    TRIGGER_SPLIT = "trigger-split"
    WEBHOOK = "webhook"
    UPDATE_PROFILE_PROPERTY = "update-profile-property"


def _temp_id() -> str:
    return str(uuid.uuid4().int)[:8]


class ActionLinks(BaseModel):
    """Links that connect actions in a flow graph."""

    next: str | None = None
    next_if_true: str | None = None
    next_if_false: str | None = None

    def to_dict(self) -> dict[str, str]:
        d: dict[str, str] = {}
        if self.next is not None:
            d["next"] = self.next
        if self.next_if_true is not None:
            d["next_if_true"] = self.next_if_true
        if self.next_if_false is not None:
            d["next_if_false"] = self.next_if_false
        return d


class BaseAction(BaseModel):
    """Base class for all flow actions."""

    temporary_id: str = Field(default_factory=_temp_id)
    type: ActionType
    links: ActionLinks = Field(default_factory=ActionLinks)
    status: str | None = None

    def to_dict(self) -> dict[str, Any]:
        d: dict[str, Any] = {
            "temporary_id": self.temporary_id,
            "type": self.type.value,
            "links": self.links.to_dict(),
        }
        if self.status:
            d["status"] = self.status
        return d


class TimeDelayAction(BaseAction):
    """A time delay between flow actions.

    Args:
        value: Length of the delay.
        unit: Unit of time — ``"seconds"``, ``"minutes"``, ``"hours"``, or ``"days"``.
        timezone: ``"account"`` or ``"profile"``.
        delay_until_time: Optional time-of-day string (e.g. ``"09:00"``).
        delay_until_weekdays: Optional list of weekdays to wait for.
    """

    type: ActionType = ActionType.TIME_DELAY
    value: int = 1
    unit: str = "hours"
    secondary_value: int = 0
    timezone: str = "account"
    delay_until_time: str | None = None
    delay_until_weekdays: list[str] | None = None

    def to_dict(self) -> dict[str, Any]:
        d = super().to_dict()
        data: dict[str, Any] = {
            "unit": self.unit,
            "value": self.value,
            "secondary_value": self.secondary_value,
            "timezone": self.timezone,
        }
        if self.delay_until_time is not None:
            data["delay_until_time"] = self.delay_until_time
        if self.delay_until_weekdays is not None:
            data["delay_until_weekdays"] = self.delay_until_weekdays
        d["data"] = data
        return d


class SendEmailAction(BaseAction):
    """Send an email action.

    Args:
        template_id: ID of a Klaviyo template to use.
        subject: Email subject line.
        preview_text: Preview text shown in inboxes.
        from_email: Sender email address.
        from_name: Sender display name.
    """

    type: ActionType = ActionType.SEND_EMAIL
    template_id: str | None = None
    subject: str = ""
    preview_text: str = ""
    from_email: str | None = None
    from_name: str | None = None

    def to_dict(self) -> dict[str, Any]:
        d = super().to_dict()
        data: dict[str, Any] = {}
        if self.template_id:
            data["template_id"] = self.template_id
        if self.subject:
            data["subject"] = self.subject
        if self.preview_text:
            data["preview_text"] = self.preview_text
        if self.from_email:
            data["from_email"] = self.from_email
        if self.from_name:
            data["from_name"] = self.from_name
        d["data"] = data
        return d


class SendSmsAction(BaseAction):
    """Send an SMS action.

    Args:
        body: The SMS message body text.
        sending_phone_number_id: ID of the sending phone number.
    """

    type: ActionType = ActionType.SEND_SMS
    body: str = ""
    sending_phone_number_id: str | None = None

    def to_dict(self) -> dict[str, Any]:
        d = super().to_dict()
        data: dict[str, Any] = {}
        if self.body:
            data["body"] = self.body
        if self.sending_phone_number_id:
            data["sending_phone_number_id"] = self.sending_phone_number_id
        d["data"] = data
        return d


class ConditionalSplitAction(BaseAction):
    """A conditional split that branches the flow based on profile conditions.

    Args:
        conditions: Raw condition groups for the profile filter.
    """

    type: ActionType = ActionType.CONDITIONAL_SPLIT
    conditions: list[dict[str, Any]] = Field(default_factory=list)

    def to_dict(self) -> dict[str, Any]:
        d = super().to_dict()
        d["data"] = {
            "profile_filter": {
                "condition_groups": [
                    {"conditions": self.conditions}
                ]
            }
        }
        return d


class WebhookAction(BaseAction):
    """A webhook action that sends an HTTP POST to an external URL.

    Args:
        url: The destination URL for the webhook.
        headers: Optional additional HTTP headers.
        body_template: JSON body template string.
    """

    type: ActionType = ActionType.WEBHOOK
    url: str = ""
    headers: dict[str, str] = Field(default_factory=dict)
    body_template: str = "{}"

    def to_dict(self) -> dict[str, Any]:
        d = super().to_dict()
        data: dict[str, Any] = {"url": self.url}
        if self.headers:
            data["headers"] = self.headers
        if self.body_template:
            data["body_template"] = self.body_template
        d["data"] = data
        return d


class UpdateProfilePropertyAction(BaseAction):
    """Update a profile property action.

    Args:
        property_name: The profile property to set.
        value: The value to assign.
    """

    type: ActionType = ActionType.UPDATE_PROFILE_PROPERTY
    property_name: str = ""
    value: Any = None

    def to_dict(self) -> dict[str, Any]:
        d = super().to_dict()
        d["data"] = {
            "property_name": self.property_name,
            "value": self.value,
        }
        return d
