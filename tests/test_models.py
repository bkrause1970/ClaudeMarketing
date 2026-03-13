"""Tests for flow models and action serialization."""

from klaviyo_flows.models.actions import (
    ActionType,
    ConditionalSplitAction,
    SendEmailAction,
    SendSmsAction,
    TimeDelayAction,
    UpdateProfilePropertyAction,
    WebhookAction,
)
from klaviyo_flows.models.flow import Flow, FlowDefinition, FlowStatus
from klaviyo_flows.models.triggers import (
    DatePropertyTrigger,
    ListTrigger,
    MetricTrigger,
    SegmentTrigger,
    TriggerFilter,
)


class TestTimeDelayAction:
    def test_defaults(self):
        action = TimeDelayAction()
        d = action.to_dict()
        assert d["type"] == "time-delay"
        assert d["data"]["unit"] == "hours"
        assert d["data"]["value"] == 1
        assert "temporary_id" in d

    def test_custom_values(self):
        action = TimeDelayAction(value=30, unit="minutes", timezone="profile")
        d = action.to_dict()
        assert d["data"]["value"] == 30
        assert d["data"]["unit"] == "minutes"
        assert d["data"]["timezone"] == "profile"

    def test_weekday_delay(self):
        action = TimeDelayAction(
            delay_until_time="09:00",
            delay_until_weekdays=["monday", "wednesday"],
        )
        d = action.to_dict()
        assert d["data"]["delay_until_time"] == "09:00"
        assert d["data"]["delay_until_weekdays"] == ["monday", "wednesday"]


class TestSendEmailAction:
    def test_serialization(self):
        action = SendEmailAction(
            template_id="TMPL_123",
            subject="Hello",
            preview_text="Preview",
            from_email="test@example.com",
            from_name="Test",
        )
        d = action.to_dict()
        assert d["type"] == "send-email"
        assert d["data"]["template_id"] == "TMPL_123"
        assert d["data"]["subject"] == "Hello"
        assert d["data"]["from_email"] == "test@example.com"


class TestSendSmsAction:
    def test_serialization(self):
        action = SendSmsAction(body="Hi {{ first_name }}!")
        d = action.to_dict()
        assert d["type"] == "send-sms"
        assert d["data"]["body"] == "Hi {{ first_name }}!"


class TestConditionalSplitAction:
    def test_serialization(self):
        action = ConditionalSplitAction(
            conditions=[{"type": "profile_property", "property": "gender", "value": "female"}]
        )
        d = action.to_dict()
        assert d["type"] == "conditional-split"
        assert len(d["data"]["profile_filter"]["condition_groups"]) == 1


class TestWebhookAction:
    def test_serialization(self):
        action = WebhookAction(url="https://example.com/hook", body_template='{"email":"{{ email }}"}')
        d = action.to_dict()
        assert d["type"] == "webhook"
        assert d["data"]["url"] == "https://example.com/hook"


class TestUpdateProfilePropertyAction:
    def test_serialization(self):
        action = UpdateProfilePropertyAction(property_name="vip", value=True)
        d = action.to_dict()
        assert d["type"] == "update-profile-property"
        assert d["data"]["property_name"] == "vip"
        assert d["data"]["value"] is True


class TestTriggers:
    def test_metric_trigger(self):
        t = MetricTrigger(metric_id="M123")
        d = t.to_dict()
        assert d["type"] == "metric"
        assert d["id"] == "M123"

    def test_list_trigger(self):
        t = ListTrigger(list_id="L456")
        d = t.to_dict()
        assert d["type"] == "list"
        assert d["id"] == "L456"

    def test_segment_trigger(self):
        t = SegmentTrigger(segment_id="S789")
        d = t.to_dict()
        assert d["type"] == "segment"
        assert d["id"] == "S789"

    def test_date_property_trigger(self):
        t = DatePropertyTrigger(property_name="birthday", offset_days=-1)
        d = t.to_dict()
        assert d["type"] == "date-property"
        assert d["property_name"] == "birthday"
        assert d["offset_days"] == -1

    def test_trigger_with_filter(self):
        tf = TriggerFilter(condition_groups=[{"conditions": [{"type": "metric", "value": 20}]}])
        t = MetricTrigger(metric_id="M1", trigger_filter=tf)
        d = t.to_dict()
        assert "trigger_filter" in d
        assert len(d["trigger_filter"]["condition_groups"]) == 1


class TestFlowModel:
    def test_to_payload(self):
        trigger = MetricTrigger(metric_id="M1")
        action = TimeDelayAction(value=4, unit="hours")
        definition = FlowDefinition(
            triggers=[trigger],
            actions=[action],
            entry_action_id=action.temporary_id,
        )
        flow = Flow(name="Test Flow", definition=definition)
        payload = flow.to_payload()

        assert payload["data"]["type"] == "flow"
        assert payload["data"]["attributes"]["name"] == "Test Flow"
        assert payload["data"]["attributes"]["status"] == "draft"
        assert len(payload["data"]["attributes"]["definition"]["triggers"]) == 1
        assert len(payload["data"]["attributes"]["definition"]["actions"]) == 1

    def test_from_response(self):
        data = {
            "type": "flow",
            "id": "abc123",
            "attributes": {"name": "My Flow", "status": "live"},
        }
        flow = Flow.from_response(data)
        assert flow.name == "My Flow"
        assert flow.status == FlowStatus.LIVE
