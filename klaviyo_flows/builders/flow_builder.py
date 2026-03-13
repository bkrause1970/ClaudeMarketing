"""Fluent builder for constructing Klaviyo flow definitions."""

from __future__ import annotations

from typing import Any

from klaviyo_flows.models.actions import (
    ActionLinks,
    BaseAction,
    ConditionalSplitAction,
    SendEmailAction,
    SendSmsAction,
    TimeDelayAction,
    UpdateProfilePropertyAction,
    WebhookAction,
)
from klaviyo_flows.models.flow import Flow, FlowDefinition, FlowStatus
from klaviyo_flows.models.triggers import (
    BaseTrigger,
    DatePropertyTrigger,
    ListTrigger,
    MetricTrigger,
    SegmentTrigger,
    TriggerFilter,
)


class FlowBuilder:
    """Fluent builder for creating Klaviyo flow payloads.

    Example::

        payload = (
            FlowBuilder("Welcome Series")
            .triggered_by_list("LIST_ID")
            .add_time_delay(hours=1)
            .add_send_email(template_id="TMPL_1", subject="Welcome!")
            .add_time_delay(days=2)
            .add_send_email(template_id="TMPL_2", subject="Getting started")
            .build_payload()
        )
    """

    def __init__(self, name: str, *, status: FlowStatus = FlowStatus.DRAFT) -> None:
        self._name = name
        self._status = status
        self._trigger: BaseTrigger | None = None
        self._profile_filter: dict[str, Any] | None = None
        self._actions: list[BaseAction] = []

    # ── Triggers ──────────────────────────────────────────────────────────

    def triggered_by_metric(
        self,
        metric_id: str,
        *,
        trigger_filter: TriggerFilter | None = None,
    ) -> FlowBuilder:
        """Set a metric-based trigger (e.g. *Placed Order*, *Viewed Product*)."""
        self._trigger = MetricTrigger(
            metric_id=metric_id,
            trigger_filter=trigger_filter,
        )
        return self

    def triggered_by_list(
        self,
        list_id: str,
        *,
        trigger_filter: TriggerFilter | None = None,
    ) -> FlowBuilder:
        """Set a list-based trigger (profile added to list)."""
        self._trigger = ListTrigger(
            list_id=list_id,
            trigger_filter=trigger_filter,
        )
        return self

    def triggered_by_segment(
        self,
        segment_id: str,
        *,
        trigger_filter: TriggerFilter | None = None,
    ) -> FlowBuilder:
        """Set a segment-based trigger (profile enters segment)."""
        self._trigger = SegmentTrigger(
            segment_id=segment_id,
            trigger_filter=trigger_filter,
        )
        return self

    def triggered_by_date_property(
        self,
        property_name: str,
        *,
        offset_days: int = 0,
        trigger_filter: TriggerFilter | None = None,
    ) -> FlowBuilder:
        """Set a date-property trigger (e.g. birthday)."""
        self._trigger = DatePropertyTrigger(
            property_name=property_name,
            offset_days=offset_days,
            trigger_filter=trigger_filter,
        )
        return self

    # ── Profile filter ────────────────────────────────────────────────────

    def with_profile_filter(self, condition_groups: list[dict[str, Any]]) -> FlowBuilder:
        """Add a profile-level filter that restricts who qualifies for the flow."""
        self._profile_filter = {"condition_groups": condition_groups}
        return self

    # ── Actions ───────────────────────────────────────────────────────────

    def _append(self, action: BaseAction) -> FlowBuilder:
        self._actions.append(action)
        return self

    def add_time_delay(
        self,
        *,
        seconds: int = 0,
        minutes: int = 0,
        hours: int = 0,
        days: int = 0,
        timezone: str = "account",
        delay_until_time: str | None = None,
        delay_until_weekdays: list[str] | None = None,
    ) -> FlowBuilder:
        """Append a time-delay action."""
        if days:
            unit, value = "days", days
        elif hours:
            unit, value = "hours", hours
        elif minutes:
            unit, value = "minutes", minutes
        else:
            unit, value = "seconds", seconds or 0
        return self._append(
            TimeDelayAction(
                value=value,
                unit=unit,
                timezone=timezone,
                delay_until_time=delay_until_time,
                delay_until_weekdays=delay_until_weekdays,
            )
        )

    def add_send_email(
        self,
        *,
        template_id: str | None = None,
        subject: str = "",
        preview_text: str = "",
        from_email: str | None = None,
        from_name: str | None = None,
        status: str | None = None,
    ) -> FlowBuilder:
        """Append a send-email action."""
        return self._append(
            SendEmailAction(
                template_id=template_id,
                subject=subject,
                preview_text=preview_text,
                from_email=from_email,
                from_name=from_name,
                status=status,
            )
        )

    def add_send_sms(
        self,
        *,
        body: str = "",
        sending_phone_number_id: str | None = None,
        status: str | None = None,
    ) -> FlowBuilder:
        """Append a send-SMS action."""
        return self._append(
            SendSmsAction(
                body=body,
                sending_phone_number_id=sending_phone_number_id,
                status=status,
            )
        )

    def add_conditional_split(
        self,
        conditions: list[dict[str, Any]],
        *,
        if_true_builder: FlowBuilder | None = None,
        if_false_builder: FlowBuilder | None = None,
    ) -> FlowBuilder:
        """Append a conditional-split action.

        Optionally provide sub-builders for the true/false branches.
        Actions from those builders are merged into this flow's action list
        with the split's ``next_if_true`` / ``next_if_false`` links set
        accordingly.
        """
        split = ConditionalSplitAction(conditions=conditions)
        self._actions.append(split)

        if if_true_builder and if_true_builder._actions:
            split.links.next_if_true = if_true_builder._actions[0].temporary_id
            self._actions.extend(if_true_builder._actions)

        if if_false_builder and if_false_builder._actions:
            split.links.next_if_false = if_false_builder._actions[0].temporary_id
            self._actions.extend(if_false_builder._actions)

        return self

    def add_webhook(
        self,
        url: str,
        *,
        headers: dict[str, str] | None = None,
        body_template: str = "{}",
    ) -> FlowBuilder:
        """Append a webhook action."""
        return self._append(
            WebhookAction(
                url=url,
                headers=headers or {},
                body_template=body_template,
            )
        )

    def add_update_profile_property(
        self,
        property_name: str,
        value: Any,
    ) -> FlowBuilder:
        """Append an update-profile-property action."""
        return self._append(
            UpdateProfilePropertyAction(
                property_name=property_name,
                value=value,
            )
        )

    # ── Build ─────────────────────────────────────────────────────────────

    def _link_sequential_actions(self) -> None:
        """Wire up ``links.next`` for sequential (non-split) actions."""
        for i, action in enumerate(self._actions):
            if action.links.next or action.links.next_if_true or action.links.next_if_false:
                continue  # already linked (e.g. conditional split)
            if i + 1 < len(self._actions):
                action.links.next = self._actions[i + 1].temporary_id

    def build(self) -> Flow:
        """Build the :class:`Flow` model."""
        self._link_sequential_actions()
        definition = FlowDefinition(
            triggers=[self._trigger] if self._trigger else [],
            profile_filter=self._profile_filter,
            actions=self._actions,
            entry_action_id=self._actions[0].temporary_id if self._actions else None,
        )
        return Flow(name=self._name, status=self._status, definition=definition)

    def build_payload(self) -> dict[str, Any]:
        """Build and return the JSON:API payload dict ready for ``create_flow``."""
        return self.build().to_payload()

    # ── Convenience constructors for common flow patterns ─────────────────

    @classmethod
    def welcome_series(
        cls,
        list_id: str,
        email_template_ids: list[str],
        *,
        delay_hours: int = 24,
        name: str = "Welcome Series",
    ) -> FlowBuilder:
        """Pre-built welcome series flow.

        Sends an email immediately when a profile joins a list, then sends
        follow-up emails separated by ``delay_hours``.
        """
        builder = cls(name).triggered_by_list(list_id)
        for i, tmpl_id in enumerate(email_template_ids):
            if i > 0:
                builder.add_time_delay(hours=delay_hours)
            builder.add_send_email(template_id=tmpl_id, subject=f"Welcome email {i + 1}")
        return builder

    @classmethod
    def abandoned_cart(
        cls,
        metric_id: str,
        email_template_id: str,
        *,
        delay_hours: int = 4,
        name: str = "Abandoned Cart",
    ) -> FlowBuilder:
        """Pre-built abandoned-cart flow.

        Waits ``delay_hours`` after the cart event, then sends an email.
        """
        return (
            cls(name)
            .triggered_by_metric(metric_id)
            .add_time_delay(hours=delay_hours)
            .add_send_email(template_id=email_template_id, subject="You left something behind!")
        )

    @classmethod
    def birthday(
        cls,
        date_property: str,
        email_template_id: str,
        *,
        offset_days: int = 0,
        name: str = "Birthday Flow",
    ) -> FlowBuilder:
        """Pre-built birthday/date-triggered flow."""
        return (
            cls(name)
            .triggered_by_date_property(date_property, offset_days=offset_days)
            .add_send_email(template_id=email_template_id, subject="Happy Birthday!")
        )
