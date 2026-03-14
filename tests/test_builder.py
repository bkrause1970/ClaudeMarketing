"""Tests for the FlowBuilder."""

from klaviyo_flows.builders.flow_builder import FlowBuilder
from klaviyo_flows.models.flow import FlowStatus


class TestFlowBuilder:
    def test_simple_linear_flow(self):
        payload = (
            FlowBuilder("Test Flow")
            .triggered_by_list("L1")
            .add_time_delay(hours=1)
            .add_send_email(template_id="T1", subject="Hi")
            .build_payload()
        )
        data = payload["data"]
        assert data["type"] == "flow"
        assert data["attributes"]["name"] == "Test Flow"
        defn = data["attributes"]["definition"]
        assert defn["triggers"][0]["type"] == "list"
        assert defn["triggers"][0]["id"] == "L1"
        actions = defn["actions"]
        assert len(actions) == 2
        # first action links to second
        assert actions[0]["links"]["next"] == actions[1]["temporary_id"]
        # second action has no next
        assert actions[1]["links"] == {"next": None}
        assert defn["entry_action_id"] == actions[0]["temporary_id"]

    def test_metric_trigger(self):
        payload = (
            FlowBuilder("Cart Flow")
            .triggered_by_metric("METRIC_1")
            .add_time_delay(hours=4)
            .build_payload()
        )
        trigger = payload["data"]["attributes"]["definition"]["triggers"][0]
        assert trigger["type"] == "metric"
        assert trigger["id"] == "METRIC_1"

    def test_segment_trigger(self):
        payload = (
            FlowBuilder("Segment Flow")
            .triggered_by_segment("SEG_1")
            .add_send_email(subject="Hello segment")
            .build_payload()
        )
        trigger = payload["data"]["attributes"]["definition"]["triggers"][0]
        assert trigger["type"] == "segment"

    def test_date_property_trigger(self):
        payload = (
            FlowBuilder("Birthday")
            .triggered_by_date_property("birthday", offset_days=-1)
            .add_send_email(subject="Happy Birthday!")
            .build_payload()
        )
        trigger = payload["data"]["attributes"]["definition"]["triggers"][0]
        assert trigger["type"] == "date-property"
        assert trigger["offset_days"] == -1

    def test_conditional_split(self):
        true_branch = FlowBuilder("_true")
        true_branch.add_send_email(template_id="T_TRUE", subject="VIP email")

        false_branch = FlowBuilder("_false")
        false_branch.add_send_email(template_id="T_FALSE", subject="Regular email")

        payload = (
            FlowBuilder("Split Flow")
            .triggered_by_list("L1")
            .add_conditional_split(
                [{"type": "profile_property", "property": "vip", "value": True}],
                if_true_builder=true_branch,
                if_false_builder=false_branch,
            )
            .build_payload()
        )
        actions = payload["data"]["attributes"]["definition"]["actions"]
        split_action = actions[0]
        assert split_action["type"] == "conditional-split"
        assert split_action["links"]["next_if_true"] == actions[1]["temporary_id"]
        assert split_action["links"]["next_if_false"] == actions[2]["temporary_id"]

    def test_webhook_action(self):
        payload = (
            FlowBuilder("Webhook Flow")
            .triggered_by_metric("M1")
            .add_webhook("https://example.com/hook")
            .build_payload()
        )
        actions = payload["data"]["attributes"]["definition"]["actions"]
        assert actions[0]["type"] == "webhook"
        assert actions[0]["data"]["url"] == "https://example.com/hook"

    def test_update_profile_property(self):
        payload = (
            FlowBuilder("Profile Update Flow")
            .triggered_by_list("L1")
            .add_update_profile_property("welcome_sent", True)
            .build_payload()
        )
        actions = payload["data"]["attributes"]["definition"]["actions"]
        assert actions[0]["type"] == "update-profile-property"
        assert actions[0]["data"]["property_name"] == "welcome_sent"

    def test_profile_filter(self):
        payload = (
            FlowBuilder("Filtered Flow")
            .triggered_by_list("L1")
            .with_profile_filter([{"conditions": [{"type": "consent", "channel": "sms"}]}])
            .add_send_sms(body="Welcome!")
            .build_payload()
        )
        defn = payload["data"]["attributes"]["definition"]
        assert defn["profile_filter"]["condition_groups"][0]["conditions"][0]["type"] == "consent"

    def test_sms_action(self):
        payload = (
            FlowBuilder("SMS Flow")
            .triggered_by_list("L1")
            .add_send_sms(body="Hi there!")
            .build_payload()
        )
        actions = payload["data"]["attributes"]["definition"]["actions"]
        assert actions[0]["type"] == "send-sms"
        assert actions[0]["data"]["body"] == "Hi there!"

    def test_status_override(self):
        flow = FlowBuilder("Live Flow", status=FlowStatus.LIVE).triggered_by_list("L1").build()
        assert flow.status == FlowStatus.LIVE


class TestConvenienceConstructors:
    def test_welcome_series(self):
        builder = FlowBuilder.welcome_series("LIST_1", ["T1", "T2", "T3"], delay_hours=12)
        payload = builder.build_payload()
        defn = payload["data"]["attributes"]["definition"]
        assert defn["triggers"][0]["type"] == "list"
        # 3 emails + 2 delays = 5 actions
        assert len(defn["actions"]) == 5
        types = [a["type"] for a in defn["actions"]]
        assert types == ["send-email", "time-delay", "send-email", "time-delay", "send-email"]

    def test_abandoned_cart(self):
        builder = FlowBuilder.abandoned_cart("METRIC_CART", "TMPL_CART", delay_hours=2)
        payload = builder.build_payload()
        defn = payload["data"]["attributes"]["definition"]
        assert defn["triggers"][0]["type"] == "metric"
        assert len(defn["actions"]) == 2
        assert defn["actions"][0]["type"] == "time-delay"
        assert defn["actions"][0]["data"]["value"] == 2

    def test_birthday(self):
        builder = FlowBuilder.birthday("birthday", "TMPL_BDAY", offset_days=-1)
        payload = builder.build_payload()
        defn = payload["data"]["attributes"]["definition"]
        assert defn["triggers"][0]["type"] == "date-property"
        assert defn["triggers"][0]["offset_days"] == -1
        assert len(defn["actions"]) == 1
