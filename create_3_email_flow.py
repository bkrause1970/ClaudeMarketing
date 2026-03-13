"""Create a 3-email flow with 2-day delays between each email."""

import asyncio

from klaviyo_flows import FlowBuilder, KlaviyoFlowsClient


async def main():
    payload = (
        FlowBuilder("3-Email Drip Sequence")
        .triggered_by_list("SLHXJh")
        .add_send_email(subject="Email 1 — Welcome aboard!")
        .add_time_delay(days=2)
        .add_send_email(subject="Email 2 — Here's what you need to know")
        .add_time_delay(days=2)
        .add_send_email(subject="Email 3 — Let's get started")
        .build_payload()
    )

    async with KlaviyoFlowsClient("pk_295a01471d3869f0a849e421a994624935") as client:
        result = await client.create_flow(payload)

    flow_id = result["data"]["id"]
    flow_name = result["data"]["attributes"]["name"]
    status = result["data"]["attributes"]["status"]
    print(f"Flow created successfully!")
    print(f"  ID:     {flow_id}")
    print(f"  Name:   {flow_name}")
    print(f"  Status: {status}")


if __name__ == "__main__":
    asyncio.run(main())
