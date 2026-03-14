// AUTO-GENERATED — do not edit. Run `npm run generate` to regenerate.
/* eslint-disable */
import { z } from "zod";

export interface ToolDef {
  name: string;
  description: string;
  method: string;
  pathTemplate: string;
  inputSchema: z.ZodType;
  params: Array<{ name: string; in: string; required: boolean }>;
  hasBody: boolean;
}

export const TOOLS: ToolDef[] = [
  {
    name: "get_accounts",
    description: "[GET] Get Accounts",
    method: "GET",
    pathTemplate: "/api/accounts",
    inputSchema: z.object({
    "fields[account]": z.array(z.enum(["test_account", "contact_information", "contact_information.default_sender_name", "contact_information.default_sender_email", "contact_information.website_url", "contact_information.organization_name", "contact_information.street_address", "contact_information.street_address.address1", "contact_information.street_address.address2", "contact_information.street_address.city", "contact_information.street_address.region", "contact_information.street_address.country", "contact_information.street_address.zip", "industry", "timezone", "preferred_currency", "public_api_key", "locale"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"fields[account]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_account",
    description: "[GET] Get Account",
    method: "GET",
    pathTemplate: "/api/accounts/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the account"),
    "fields[account]": z.array(z.enum(["test_account", "contact_information", "contact_information.default_sender_name", "contact_information.default_sender_email", "contact_information.website_url", "contact_information.organization_name", "contact_information.street_address", "contact_information.street_address.address1", "contact_information.street_address.address2", "contact_information.street_address.city", "contact_information.street_address.region", "contact_information.street_address.country", "contact_information.street_address.zip", "industry", "timezone", "preferred_currency", "public_api_key", "locale"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[account]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_campaigns",
    description: "[GET] Get Campaigns",
    method: "GET",
    pathTemplate: "/api/campaigns",
    inputSchema: z.object({
    "fields[campaign-message]": z.array(z.enum(["definition", "definition.channel", "definition.label", "definition.content", "definition.content.subject", "definition.content.preview_text", "definition.content.from_email", "definition.content.from_label", "definition.content.reply_to_email", "definition.content.cc_email", "definition.content.bcc_email", "definition.content.body", "definition.content.media_url", "definition.render_options", "definition.render_options.shorten_links", "definition.render_options.add_org_prefix", "definition.render_options.add_info_link", "definition.render_options.add_opt_out_language", "definition.notification_type", "definition.content.title", "definition.content.dynamic_image", "definition.kv_pairs", "definition.options", "definition.options.on_open", "definition.options.on_open.type", "definition.options.on_open.ios_deep_link", "definition.options.on_open.android_deep_link", "definition.options.badge", "definition.options.badge.display", "definition.options.badge.badge_options", "definition.options.badge.badge_options.badge_config", "definition.options.badge.badge_options.value", "definition.options.badge.badge_options.set_from_property", "definition.options.play_sound", "send_times", "created_at", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[campaign]": z.array(z.enum(["name", "status", "archived", "audiences", "audiences.included", "audiences.excluded", "send_options", "send_options.use_smart_sending", "tracking_options", "tracking_options.add_tracking_params", "tracking_options.custom_tracking_params", "tracking_options.is_tracking_clicks", "tracking_options.is_tracking_opens", "send_strategy", "send_strategy.method", "send_strategy.datetime", "send_strategy.options", "send_strategy.options.is_local", "send_strategy.options.send_past_recipients_immediately", "send_strategy.date", "send_strategy.throttle_percentage", "created_at", "scheduled_at", "updated_at", "send_time"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`id`: `any`<br>`messages.channel`: `equals`<br>`nam"),
    "include": z.array(z.enum(["campaign-messages", "tags"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created_at", "-created_at", "id", "-id", "name", "-name", "scheduled_at", "-scheduled_at", "updated_at", "-updated_at"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[campaign-message]","in":"query","required":false},{"name":"fields[campaign]","in":"query","required":false},{"name":"fields[tag]","in":"query","required":false},{"name":"filter","in":"query","required":true},{"name":"include","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_campaign",
    description: "[POST] Create Campaign",
    method: "POST",
    pathTemplate: "/api/campaigns",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("campaign"),
  attributes: z.object({
  name: z.string(),
  audiences: z.object({
  included: z.array(z.string()),
  excluded: z.array(z.string()).optional()
}),
  send_strategy: z.union([z.object({
  method: z.literal("static"),
  datetime: z.string(),
  options: z.union([z.object({
  is_local: z.unknown(),
  send_past_recipients_immediately: z.unknown().optional()
}), z.object({
  is_local: z.unknown()
})]).optional()
}), z.object({
  method: z.literal("throttled"),
  datetime: z.string(),
  throttle_percentage: z.union([z.literal(10), z.literal(11), z.literal(13), z.literal(14), z.literal(17), z.literal(20), z.literal(25), z.literal(33), z.literal(50)])
}), z.object({
  method: z.literal("immediate")
}), z.object({
  method: z.literal("smart_send_time"),
  date: z.string()
})]).optional(),
  send_options: z.union([z.object({
  use_smart_sending: z.boolean().optional()
}), z.object({
  use_smart_sending: z.boolean().optional()
}), z.object({
  use_smart_sending: z.boolean().optional()
})]).optional(),
  tracking_options: z.union([z.object({
  add_tracking_params: z.boolean().optional(),
  custom_tracking_params: z.array(z.union([z.unknown(), z.unknown()])).optional(),
  is_tracking_clicks: z.boolean().optional(),
  is_tracking_opens: z.boolean().optional()
}), z.object({
  add_tracking_params: z.boolean().optional(),
  custom_tracking_params: z.array(z.union([z.unknown(), z.unknown()])).optional()
})]).optional(),
  "campaign-messages": z.object({
  data: z.array(z.object({
  type: z.literal("campaign-message"),
  attributes: z.object({
  definition: z.unknown()
}),
  relationships: z.object({
  image: z.unknown().optional()
}).optional()
}))
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_campaign",
    description: "[GET] Get Campaign",
    method: "GET",
    pathTemplate: "/api/campaigns/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The campaign ID to be retrieved"),
    "fields[campaign-message]": z.array(z.enum(["definition", "definition.channel", "definition.label", "definition.content", "definition.content.subject", "definition.content.preview_text", "definition.content.from_email", "definition.content.from_label", "definition.content.reply_to_email", "definition.content.cc_email", "definition.content.bcc_email", "definition.content.body", "definition.content.media_url", "definition.render_options", "definition.render_options.shorten_links", "definition.render_options.add_org_prefix", "definition.render_options.add_info_link", "definition.render_options.add_opt_out_language", "definition.notification_type", "definition.content.title", "definition.content.dynamic_image", "definition.kv_pairs", "definition.options", "definition.options.on_open", "definition.options.on_open.type", "definition.options.on_open.ios_deep_link", "definition.options.on_open.android_deep_link", "definition.options.badge", "definition.options.badge.display", "definition.options.badge.badge_options", "definition.options.badge.badge_options.badge_config", "definition.options.badge.badge_options.value", "definition.options.badge.badge_options.set_from_property", "definition.options.play_sound", "send_times", "created_at", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[campaign]": z.array(z.enum(["name", "status", "archived", "audiences", "audiences.included", "audiences.excluded", "send_options", "send_options.use_smart_sending", "tracking_options", "tracking_options.add_tracking_params", "tracking_options.custom_tracking_params", "tracking_options.is_tracking_clicks", "tracking_options.is_tracking_opens", "send_strategy", "send_strategy.method", "send_strategy.datetime", "send_strategy.options", "send_strategy.options.is_local", "send_strategy.options.send_past_recipients_immediately", "send_strategy.date", "send_strategy.throttle_percentage", "created_at", "scheduled_at", "updated_at", "send_time"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.enum(["campaign-messages", "tags"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[campaign-message]","in":"query","required":false},{"name":"fields[campaign]","in":"query","required":false},{"name":"fields[tag]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_campaign",
    description: "[PATCH] Update Campaign",
    method: "PATCH",
    pathTemplate: "/api/campaigns/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The campaign ID to be retrieved"),
    "body": z.object({
  data: z.object({
  type: z.literal("campaign"),
  id: z.string(),
  attributes: z.object({
  name: z.string().optional(),
  audiences: z.object({
  included: z.array(z.string()).optional(),
  excluded: z.array(z.string()).optional()
}).optional(),
  send_options: z.union([z.object({
  use_smart_sending: z.boolean().optional()
}), z.object({
  use_smart_sending: z.boolean().optional()
}), z.object({
  use_smart_sending: z.boolean().optional()
})]).optional(),
  tracking_options: z.union([z.object({
  add_tracking_params: z.boolean().optional(),
  custom_tracking_params: z.array(z.union([z.unknown(), z.unknown()])).optional(),
  is_tracking_clicks: z.boolean().optional(),
  is_tracking_opens: z.boolean().optional()
}), z.object({
  add_tracking_params: z.boolean().optional(),
  custom_tracking_params: z.array(z.union([z.unknown(), z.unknown()])).optional()
})]).optional(),
  send_strategy: z.union([z.object({
  method: z.literal("static"),
  datetime: z.string(),
  options: z.union([z.object({
  is_local: z.unknown(),
  send_past_recipients_immediately: z.unknown().optional()
}), z.object({
  is_local: z.unknown()
})]).optional()
}), z.object({
  method: z.literal("throttled"),
  datetime: z.string(),
  throttle_percentage: z.union([z.literal(10), z.literal(11), z.literal(13), z.literal(14), z.literal(17), z.literal(20), z.literal(25), z.literal(33), z.literal(50)])
}), z.object({
  method: z.literal("immediate")
}), z.object({
  method: z.literal("smart_send_time"),
  date: z.string()
})]).optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_campaign",
    description: "[DELETE] Delete Campaign",
    method: "DELETE",
    pathTemplate: "/api/campaigns/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The campaign ID to be deleted")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_campaign_message",
    description: "[GET] Get Campaign Message",
    method: "GET",
    pathTemplate: "/api/campaign-messages/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The message ID to be retrieved"),
    "fields[campaign-message]": z.array(z.enum(["definition", "definition.channel", "definition.label", "definition.content", "definition.content.subject", "definition.content.preview_text", "definition.content.from_email", "definition.content.from_label", "definition.content.reply_to_email", "definition.content.cc_email", "definition.content.bcc_email", "definition.content.body", "definition.content.media_url", "definition.render_options", "definition.render_options.shorten_links", "definition.render_options.add_org_prefix", "definition.render_options.add_info_link", "definition.render_options.add_opt_out_language", "definition.notification_type", "definition.content.title", "definition.content.dynamic_image", "definition.kv_pairs", "definition.options", "definition.options.on_open", "definition.options.on_open.type", "definition.options.on_open.ios_deep_link", "definition.options.on_open.android_deep_link", "definition.options.badge", "definition.options.badge.display", "definition.options.badge.badge_options", "definition.options.badge.badge_options.badge_config", "definition.options.badge.badge_options.value", "definition.options.badge.badge_options.set_from_property", "definition.options.play_sound", "send_times", "created_at", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[campaign]": z.array(z.enum(["name", "status", "archived", "audiences", "audiences.included", "audiences.excluded", "send_options", "send_options.use_smart_sending", "tracking_options", "tracking_options.add_tracking_params", "tracking_options.custom_tracking_params", "tracking_options.is_tracking_clicks", "tracking_options.is_tracking_opens", "send_strategy", "send_strategy.method", "send_strategy.datetime", "send_strategy.options", "send_strategy.options.is_local", "send_strategy.options.send_past_recipients_immediately", "send_strategy.date", "send_strategy.throttle_percentage", "created_at", "scheduled_at", "updated_at", "send_time"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[image]": z.array(z.enum(["name", "image_url", "format", "size", "hidden", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[template]": z.array(z.enum(["name", "editor_type", "html", "text", "amp", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.enum(["campaign", "image", "template"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[campaign-message]","in":"query","required":false},{"name":"fields[campaign]","in":"query","required":false},{"name":"fields[image]","in":"query","required":false},{"name":"fields[template]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_campaign_message",
    description: "[PATCH] Update Campaign Message",
    method: "PATCH",
    pathTemplate: "/api/campaign-messages/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The message ID to be retrieved"),
    "body": z.object({
  data: z.object({
  type: z.literal("campaign-message"),
  id: z.string(),
  attributes: z.object({
  definition: z.union([z.object({
  channel: z.literal("email"),
  label: z.string().optional(),
  content: z.object({
  subject: z.string().optional(),
  preview_text: z.string().optional(),
  from_email: z.string().optional(),
  from_label: z.string().optional(),
  reply_to_email: z.string().optional(),
  cc_email: z.string().optional(),
  bcc_email: z.string().optional()
}).optional()
}), z.object({
  channel: z.literal("sms"),
  content: z.object({
  body: z.string().optional()
}).optional(),
  render_options: z.object({
  shorten_links: z.boolean().optional(),
  add_org_prefix: z.boolean().optional(),
  add_info_link: z.boolean().optional(),
  add_opt_out_language: z.boolean().optional()
}).optional()
}), z.object({
  channel: z.literal("mobile_push"),
  kv_pairs: z.record(z.unknown()).optional(),
  content: z.object({
  title: z.string().optional(),
  body: z.string().optional(),
  dynamic_image: z.string().optional()
}).optional(),
  options: z.object({
  on_open: z.union([z.unknown(), z.unknown()]).optional(),
  badge: z.union([z.unknown(), z.unknown()]).optional(),
  play_sound: z.boolean().optional()
}).optional(),
  notification_type: z.literal("standard").optional()
}), z.object({
  channel: z.literal("mobile_push"),
  kv_pairs: z.record(z.unknown()).optional(),
  notification_type: z.literal("silent").optional()
})]).optional()
}),
  relationships: z.object({
  image: z.object({
  data: z.object({
  type: z.literal("image"),
  id: z.string()
}).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "get_campaign_send_job",
    description: "[GET] Get Campaign Send Job",
    method: "GET",
    pathTemplate: "/api/campaign-send-jobs/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the campaign to send"),
    "fields[campaign-send-job]": z.array(z.literal("status")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[campaign-send-job]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "cancel_campaign_send",
    description: "[PATCH] Cancel Campaign Send",
    method: "PATCH",
    pathTemplate: "/api/campaign-send-jobs/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the currently sending campaign to cancel or revert"),
    "body": z.object({
  data: z.object({
  type: z.literal("campaign-send-job"),
  id: z.string(),
  attributes: z.object({
  action: z.enum(["cancel", "revert"])
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "get_campaign_recipient_estimation_job",
    description: "[GET] Get Campaign Recipient Estimation Job",
    method: "GET",
    pathTemplate: "/api/campaign-recipient-estimation-jobs/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the campaign to get recipient estimation status"),
    "fields[campaign-recipient-estimation-job]": z.array(z.literal("status")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[campaign-recipient-estimation-job]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_campaign_recipient_estimation",
    description: "[GET] Get Campaign Recipient Estimation",
    method: "GET",
    pathTemplate: "/api/campaign-recipient-estimations/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the campaign for which to get the estimated number of recipients"),
    "fields[campaign-recipient-estimation]": z.array(z.literal("estimated_recipient_count")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[campaign-recipient-estimation]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_campaign_clone",
    description: "[POST] Create Campaign Clone",
    method: "POST",
    pathTemplate: "/api/campaign-clone",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("campaign"),
  id: z.string(),
  attributes: z.object({
  new_name: z.string().optional()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "assign_template_to_campaign_message",
    description: "[POST] Assign Template to Campaign Message",
    method: "POST",
    pathTemplate: "/api/campaign-message-assign-template",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("campaign-message"),
  id: z.string(),
  relationships: z.object({
  template: z.object({
  data: z.object({
  type: z.literal("template"),
  id: z.string()
}).optional()
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "send_campaign",
    description: "[POST] Send Campaign",
    method: "POST",
    pathTemplate: "/api/campaign-send-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("campaign-send-job"),
  id: z.string()
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "refresh_campaign_recipient_estimation",
    description: "[POST] Refresh Campaign Recipient Estimation",
    method: "POST",
    pathTemplate: "/api/campaign-recipient-estimation-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("campaign-recipient-estimation-job"),
  id: z.string()
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_campaign_for_campaign_message",
    description: "[GET] Get Campaign for Campaign Message",
    method: "GET",
    pathTemplate: "/api/campaign-messages/{id}/campaign",
    inputSchema: z.object({
    "id": z.string(),
    "fields[campaign]": z.array(z.enum(["name", "status", "archived", "audiences", "audiences.included", "audiences.excluded", "send_options", "send_options.use_smart_sending", "tracking_options", "tracking_options.add_tracking_params", "tracking_options.custom_tracking_params", "tracking_options.is_tracking_clicks", "tracking_options.is_tracking_opens", "send_strategy", "send_strategy.method", "send_strategy.datetime", "send_strategy.options", "send_strategy.options.is_local", "send_strategy.options.send_past_recipients_immediately", "send_strategy.date", "send_strategy.throttle_percentage", "created_at", "scheduled_at", "updated_at", "send_time"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[campaign]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_campaign_id_for_campaign_message",
    description: "[GET] Get Campaign ID for Campaign Message",
    method: "GET",
    pathTemplate: "/api/campaign-messages/{id}/relationships/campaign",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_template_for_campaign_message",
    description: "[GET] Get Template for Campaign Message",
    method: "GET",
    pathTemplate: "/api/campaign-messages/{id}/template",
    inputSchema: z.object({
    "id": z.string(),
    "fields[template]": z.array(z.enum(["name", "editor_type", "html", "text", "amp", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[template]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_template_id_for_campaign_message",
    description: "[GET] Get Template ID for Campaign Message",
    method: "GET",
    pathTemplate: "/api/campaign-messages/{id}/relationships/template",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_image_for_campaign_message",
    description: "[GET] Get Image for Campaign Message",
    method: "GET",
    pathTemplate: "/api/campaign-messages/{id}/image",
    inputSchema: z.object({
    "id": z.string(),
    "fields[image]": z.array(z.enum(["name", "image_url", "format", "size", "hidden", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[image]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_image_id_for_campaign_message",
    description: "[GET] Get Image ID for Campaign Message",
    method: "GET",
    pathTemplate: "/api/campaign-messages/{id}/relationships/image",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "update_image_for_campaign_message",
    description: "[PATCH] Update Image for Campaign Message",
    method: "PATCH",
    pathTemplate: "/api/campaign-messages/{id}/relationships/image",
    inputSchema: z.object({
    "id": z.string(),
    "body": z.object({
  data: z.object({
  type: z.literal("image"),
  id: z.string()
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "get_tags_for_campaign",
    description: "[GET] Get Tags for Campaign",
    method: "GET",
    pathTemplate: "/api/campaigns/{id}/tags",
    inputSchema: z.object({
    "id": z.string(),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[tag]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_tag_ids_for_campaign",
    description: "[GET] Get Tag IDs for Campaign",
    method: "GET",
    pathTemplate: "/api/campaigns/{id}/relationships/tags",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_messages_for_campaign",
    description: "[GET] Get Messages for Campaign",
    method: "GET",
    pathTemplate: "/api/campaigns/{id}/campaign-messages",
    inputSchema: z.object({
    "id": z.string(),
    "fields[campaign-message]": z.array(z.enum(["definition", "definition.channel", "definition.label", "definition.content", "definition.content.subject", "definition.content.preview_text", "definition.content.from_email", "definition.content.from_label", "definition.content.reply_to_email", "definition.content.cc_email", "definition.content.bcc_email", "definition.content.body", "definition.content.media_url", "definition.render_options", "definition.render_options.shorten_links", "definition.render_options.add_org_prefix", "definition.render_options.add_info_link", "definition.render_options.add_opt_out_language", "definition.notification_type", "definition.content.title", "definition.content.dynamic_image", "definition.kv_pairs", "definition.options", "definition.options.on_open", "definition.options.on_open.type", "definition.options.on_open.ios_deep_link", "definition.options.on_open.android_deep_link", "definition.options.badge", "definition.options.badge.display", "definition.options.badge.badge_options", "definition.options.badge.badge_options.badge_config", "definition.options.badge.badge_options.value", "definition.options.badge.badge_options.set_from_property", "definition.options.play_sound", "send_times", "created_at", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[campaign]": z.array(z.enum(["name", "status", "archived", "audiences", "audiences.included", "audiences.excluded", "send_options", "send_options.use_smart_sending", "tracking_options", "tracking_options.add_tracking_params", "tracking_options.custom_tracking_params", "tracking_options.is_tracking_clicks", "tracking_options.is_tracking_opens", "send_strategy", "send_strategy.method", "send_strategy.datetime", "send_strategy.options", "send_strategy.options.is_local", "send_strategy.options.send_past_recipients_immediately", "send_strategy.date", "send_strategy.throttle_percentage", "created_at", "scheduled_at", "updated_at", "send_time"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[image]": z.array(z.enum(["name", "image_url", "format", "size", "hidden", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[template]": z.array(z.enum(["name", "editor_type", "html", "text", "amp", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.enum(["campaign", "image", "template"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[campaign-message]","in":"query","required":false},{"name":"fields[campaign]","in":"query","required":false},{"name":"fields[image]","in":"query","required":false},{"name":"fields[template]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_message_ids_for_campaign",
    description: "[GET] Get Message IDs for Campaign",
    method: "GET",
    pathTemplate: "/api/campaigns/{id}/relationships/campaign-messages",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_catalog_items",
    description: "[GET] Get Catalog Items",
    method: "GET",
    pathTemplate: "/api/catalog-items",
    inputSchema: z.object({
    "fields[catalog-item]": z.array(z.enum(["external_id", "title", "description", "price", "url", "image_full_url", "image_thumbnail_url", "images", "custom_metadata", "published", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[catalog-variant]": z.array(z.enum(["external_id", "title", "description", "sku", "inventory_policy", "inventory_quantity", "price", "url", "image_full_url", "image_thumbnail_url", "images", "custom_metadata", "published", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`ids`: `any`<br>`category.id`: `equals`<br>`title`:").optional(),
    "include": z.array(z.literal("variants")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created", "-created"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[catalog-item]","in":"query","required":false},{"name":"fields[catalog-variant]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"include","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_catalog_item",
    description: "[POST] Create Catalog Item",
    method: "POST",
    pathTemplate: "/api/catalog-items",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-item"),
  attributes: z.object({
  external_id: z.string(),
  integration_type: z.literal("$custom").optional(),
  title: z.string(),
  price: z.number().optional(),
  catalog_type: z.string().optional(),
  description: z.string(),
  url: z.string(),
  image_full_url: z.string().optional(),
  image_thumbnail_url: z.string().optional(),
  images: z.array(z.string()).optional(),
  custom_metadata: z.record(z.unknown()).optional(),
  published: z.boolean().optional()
}),
  relationships: z.object({
  categories: z.object({
  data: z.array(z.object({
  type: z.literal("catalog-category"),
  id: z.string()
})).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_catalog_item",
    description: "[GET] Get Catalog Item",
    method: "GET",
    pathTemplate: "/api/catalog-items/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The catalog item ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog is "),
    "fields[catalog-item]": z.array(z.enum(["external_id", "title", "description", "price", "url", "image_full_url", "image_thumbnail_url", "images", "custom_metadata", "published", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[catalog-variant]": z.array(z.enum(["external_id", "title", "description", "sku", "inventory_policy", "inventory_quantity", "price", "url", "image_full_url", "image_thumbnail_url", "images", "custom_metadata", "published", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("variants")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[catalog-item]","in":"query","required":false},{"name":"fields[catalog-variant]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_catalog_item",
    description: "[PATCH] Update Catalog Item",
    method: "PATCH",
    pathTemplate: "/api/catalog-items/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The catalog item ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog is "),
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-item"),
  id: z.string(),
  attributes: z.object({
  title: z.string().optional(),
  price: z.number().optional(),
  description: z.string().optional(),
  url: z.string().optional(),
  image_full_url: z.string().optional(),
  image_thumbnail_url: z.string().optional(),
  images: z.array(z.string()).optional(),
  custom_metadata: z.record(z.unknown()).optional(),
  published: z.boolean().optional()
}),
  relationships: z.object({
  categories: z.object({
  data: z.array(z.object({
  type: z.literal("catalog-category"),
  id: z.string()
})).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_catalog_item",
    description: "[DELETE] Delete Catalog Item",
    method: "DELETE",
    pathTemplate: "/api/catalog-items/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The catalog item ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog is ")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_catalog_variants",
    description: "[GET] Get Catalog Variants",
    method: "GET",
    pathTemplate: "/api/catalog-variants",
    inputSchema: z.object({
    "fields[catalog-variant]": z.array(z.enum(["external_id", "title", "description", "sku", "inventory_policy", "inventory_quantity", "price", "url", "image_full_url", "image_thumbnail_url", "images", "custom_metadata", "published", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`ids`: `any`<br>`item.id`: `equals`<br>`sku`: `equa").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created", "-created"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[catalog-variant]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_catalog_variant",
    description: "[POST] Create Catalog Variant",
    method: "POST",
    pathTemplate: "/api/catalog-variants",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-variant"),
  attributes: z.object({
  external_id: z.string(),
  catalog_type: z.string().optional(),
  integration_type: z.literal("$custom").optional(),
  title: z.string(),
  description: z.string(),
  sku: z.string(),
  inventory_policy: z.union([z.literal(0), z.literal(1), z.literal(2)]).optional(),
  inventory_quantity: z.number(),
  price: z.number(),
  url: z.string(),
  image_full_url: z.string().optional(),
  image_thumbnail_url: z.string().optional(),
  images: z.array(z.string()).optional(),
  custom_metadata: z.record(z.unknown()).optional(),
  published: z.boolean().optional()
}),
  relationships: z.object({
  item: z.object({
  data: z.object({
  type: z.literal("catalog-item"),
  id: z.string()
}).optional()
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_catalog_variant",
    description: "[GET] Get Catalog Variant",
    method: "GET",
    pathTemplate: "/api/catalog-variants/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The catalog variant ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog "),
    "fields[catalog-variant]": z.array(z.enum(["external_id", "title", "description", "sku", "inventory_policy", "inventory_quantity", "price", "url", "image_full_url", "image_thumbnail_url", "images", "custom_metadata", "published", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[catalog-variant]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_catalog_variant",
    description: "[PATCH] Update Catalog Variant",
    method: "PATCH",
    pathTemplate: "/api/catalog-variants/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The catalog variant ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog "),
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-variant"),
  id: z.string(),
  attributes: z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  sku: z.string().optional(),
  inventory_policy: z.union([z.literal(0), z.literal(1), z.literal(2)]).optional(),
  inventory_quantity: z.number().optional(),
  price: z.number().optional(),
  url: z.string().optional(),
  image_full_url: z.string().optional(),
  image_thumbnail_url: z.string().optional(),
  images: z.array(z.string()).optional(),
  custom_metadata: z.record(z.unknown()).optional(),
  published: z.boolean().optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_catalog_variant",
    description: "[DELETE] Delete Catalog Variant",
    method: "DELETE",
    pathTemplate: "/api/catalog-variants/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The catalog variant ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog ")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_catalog_categories",
    description: "[GET] Get Catalog Categories",
    method: "GET",
    pathTemplate: "/api/catalog-categories",
    inputSchema: z.object({
    "fields[catalog-category]": z.array(z.enum(["external_id", "name", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`ids`: `any`<br>`item.id`: `equals`<br>`name`: `con").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created", "-created"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[catalog-category]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_catalog_category",
    description: "[POST] Create Catalog Category",
    method: "POST",
    pathTemplate: "/api/catalog-categories",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-category"),
  attributes: z.object({
  external_id: z.string(),
  name: z.string(),
  integration_type: z.literal("$custom").optional(),
  catalog_type: z.string().optional()
}),
  relationships: z.object({
  items: z.object({
  data: z.array(z.object({
  type: z.literal("catalog-item"),
  id: z.string()
})).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_catalog_category",
    description: "[GET] Get Catalog Category",
    method: "GET",
    pathTemplate: "/api/catalog-categories/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The catalog category ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog"),
    "fields[catalog-category]": z.array(z.enum(["external_id", "name", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[catalog-category]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_catalog_category",
    description: "[PATCH] Update Catalog Category",
    method: "PATCH",
    pathTemplate: "/api/catalog-categories/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The catalog category ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog"),
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-category"),
  id: z.string(),
  attributes: z.object({
  name: z.string().optional()
}),
  relationships: z.object({
  items: z.object({
  data: z.array(z.object({
  type: z.literal("catalog-item"),
  id: z.string()
})).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_catalog_category",
    description: "[DELETE] Delete Catalog Category",
    method: "DELETE",
    pathTemplate: "/api/catalog-categories/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The catalog category ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_bulk_create_catalog_items_jobs",
    description: "[GET] Get Bulk Create Catalog Items Jobs",
    method: "GET",
    pathTemplate: "/api/catalog-item-bulk-create-jobs",
    inputSchema: z.object({
    "fields[catalog-item-bulk-create-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`status`: `equals`").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"fields[catalog-item-bulk-create-job]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "bulk_create_catalog_items",
    description: "[POST] Bulk Create Catalog Items",
    method: "POST",
    pathTemplate: "/api/catalog-item-bulk-create-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-item-bulk-create-job"),
  attributes: z.object({
  items: z.object({
  data: z.array(z.object({
  type: z.literal("catalog-item"),
  attributes: z.object({
  external_id: z.unknown(),
  integration_type: z.unknown().optional(),
  title: z.unknown(),
  price: z.unknown().optional(),
  catalog_type: z.unknown().optional(),
  description: z.unknown(),
  url: z.unknown(),
  image_full_url: z.unknown().optional(),
  image_thumbnail_url: z.unknown().optional(),
  images: z.unknown().optional(),
  custom_metadata: z.unknown().optional(),
  published: z.unknown().optional()
}),
  relationships: z.object({
  categories: z.unknown().optional()
}).optional()
}))
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_bulk_create_catalog_items_job",
    description: "[GET] Get Bulk Create Catalog Items Job",
    method: "GET",
    pathTemplate: "/api/catalog-item-bulk-create-jobs/{job_id}",
    inputSchema: z.object({
    "job_id": z.string().describe("ID of the job to retrieve."),
    "fields[catalog-item-bulk-create-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[catalog-item]": z.array(z.enum(["external_id", "title", "description", "price", "url", "image_full_url", "image_thumbnail_url", "images", "custom_metadata", "published", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("items")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"job_id","in":"path","required":true},{"name":"fields[catalog-item-bulk-create-job]","in":"query","required":false},{"name":"fields[catalog-item]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_bulk_update_catalog_items_jobs",
    description: "[GET] Get Bulk Update Catalog Items Jobs",
    method: "GET",
    pathTemplate: "/api/catalog-item-bulk-update-jobs",
    inputSchema: z.object({
    "fields[catalog-item-bulk-update-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`status`: `equals`").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"fields[catalog-item-bulk-update-job]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "bulk_update_catalog_items",
    description: "[POST] Bulk Update Catalog Items",
    method: "POST",
    pathTemplate: "/api/catalog-item-bulk-update-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-item-bulk-update-job"),
  attributes: z.object({
  items: z.object({
  data: z.array(z.object({
  type: z.literal("catalog-item"),
  id: z.string(),
  attributes: z.object({
  title: z.unknown().optional(),
  price: z.unknown().optional(),
  description: z.unknown().optional(),
  url: z.unknown().optional(),
  image_full_url: z.unknown().optional(),
  image_thumbnail_url: z.unknown().optional(),
  images: z.unknown().optional(),
  custom_metadata: z.unknown().optional(),
  published: z.unknown().optional()
}),
  relationships: z.object({
  categories: z.unknown().optional()
}).optional()
}))
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_bulk_update_catalog_items_job",
    description: "[GET] Get Bulk Update Catalog Items Job",
    method: "GET",
    pathTemplate: "/api/catalog-item-bulk-update-jobs/{job_id}",
    inputSchema: z.object({
    "job_id": z.string().describe("ID of the job to retrieve."),
    "fields[catalog-item-bulk-update-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[catalog-item]": z.array(z.enum(["external_id", "title", "description", "price", "url", "image_full_url", "image_thumbnail_url", "images", "custom_metadata", "published", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("items")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"job_id","in":"path","required":true},{"name":"fields[catalog-item-bulk-update-job]","in":"query","required":false},{"name":"fields[catalog-item]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_bulk_delete_catalog_items_jobs",
    description: "[GET] Get Bulk Delete Catalog Items Jobs",
    method: "GET",
    pathTemplate: "/api/catalog-item-bulk-delete-jobs",
    inputSchema: z.object({
    "fields[catalog-item-bulk-delete-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`status`: `equals`").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"fields[catalog-item-bulk-delete-job]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "bulk_delete_catalog_items",
    description: "[POST] Bulk Delete Catalog Items",
    method: "POST",
    pathTemplate: "/api/catalog-item-bulk-delete-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-item-bulk-delete-job"),
  attributes: z.object({
  items: z.object({
  data: z.array(z.object({
  type: z.literal("catalog-item"),
  id: z.string()
}))
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_bulk_delete_catalog_items_job",
    description: "[GET] Get Bulk Delete Catalog Items Job",
    method: "GET",
    pathTemplate: "/api/catalog-item-bulk-delete-jobs/{job_id}",
    inputSchema: z.object({
    "job_id": z.string().describe("ID of the job to retrieve."),
    "fields[catalog-item-bulk-delete-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"job_id","in":"path","required":true},{"name":"fields[catalog-item-bulk-delete-job]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_bulk_create_variants_jobs",
    description: "[GET] Get Bulk Create Variants Jobs",
    method: "GET",
    pathTemplate: "/api/catalog-variant-bulk-create-jobs",
    inputSchema: z.object({
    "fields[catalog-variant-bulk-create-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`status`: `equals`").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"fields[catalog-variant-bulk-create-job]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "bulk_create_catalog_variants",
    description: "[POST] Bulk Create Catalog Variants",
    method: "POST",
    pathTemplate: "/api/catalog-variant-bulk-create-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-variant-bulk-create-job"),
  attributes: z.object({
  variants: z.object({
  data: z.array(z.object({
  type: z.literal("catalog-variant"),
  attributes: z.object({
  external_id: z.unknown(),
  catalog_type: z.unknown().optional(),
  integration_type: z.unknown().optional(),
  title: z.unknown(),
  description: z.unknown(),
  sku: z.unknown(),
  inventory_policy: z.unknown().optional(),
  inventory_quantity: z.unknown(),
  price: z.unknown(),
  url: z.unknown(),
  image_full_url: z.unknown().optional(),
  image_thumbnail_url: z.unknown().optional(),
  images: z.unknown().optional(),
  custom_metadata: z.unknown().optional(),
  published: z.unknown().optional()
}),
  relationships: z.object({
  item: z.unknown()
})
}))
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_bulk_create_variants_job",
    description: "[GET] Get Bulk Create Variants Job",
    method: "GET",
    pathTemplate: "/api/catalog-variant-bulk-create-jobs/{job_id}",
    inputSchema: z.object({
    "job_id": z.string().describe("ID of the job to retrieve."),
    "fields[catalog-variant-bulk-create-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[catalog-variant]": z.array(z.enum(["external_id", "title", "description", "sku", "inventory_policy", "inventory_quantity", "price", "url", "image_full_url", "image_thumbnail_url", "images", "custom_metadata", "published", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("variants")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"job_id","in":"path","required":true},{"name":"fields[catalog-variant-bulk-create-job]","in":"query","required":false},{"name":"fields[catalog-variant]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_bulk_update_variants_jobs",
    description: "[GET] Get Bulk Update Variants Jobs",
    method: "GET",
    pathTemplate: "/api/catalog-variant-bulk-update-jobs",
    inputSchema: z.object({
    "fields[catalog-variant-bulk-update-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`status`: `equals`").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"fields[catalog-variant-bulk-update-job]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "bulk_update_catalog_variants",
    description: "[POST] Bulk Update Catalog Variants",
    method: "POST",
    pathTemplate: "/api/catalog-variant-bulk-update-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-variant-bulk-update-job"),
  attributes: z.object({
  variants: z.object({
  data: z.array(z.object({
  type: z.literal("catalog-variant"),
  id: z.string(),
  attributes: z.object({
  title: z.unknown().optional(),
  description: z.unknown().optional(),
  sku: z.unknown().optional(),
  inventory_policy: z.unknown().optional(),
  inventory_quantity: z.unknown().optional(),
  price: z.unknown().optional(),
  url: z.unknown().optional(),
  image_full_url: z.unknown().optional(),
  image_thumbnail_url: z.unknown().optional(),
  images: z.unknown().optional(),
  custom_metadata: z.unknown().optional(),
  published: z.unknown().optional()
})
}))
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_bulk_update_variants_job",
    description: "[GET] Get Bulk Update Variants Job",
    method: "GET",
    pathTemplate: "/api/catalog-variant-bulk-update-jobs/{job_id}",
    inputSchema: z.object({
    "job_id": z.string().describe("ID of the job to retrieve."),
    "fields[catalog-variant-bulk-update-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[catalog-variant]": z.array(z.enum(["external_id", "title", "description", "sku", "inventory_policy", "inventory_quantity", "price", "url", "image_full_url", "image_thumbnail_url", "images", "custom_metadata", "published", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("variants")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"job_id","in":"path","required":true},{"name":"fields[catalog-variant-bulk-update-job]","in":"query","required":false},{"name":"fields[catalog-variant]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_bulk_delete_variants_jobs",
    description: "[GET] Get Bulk Delete Variants Jobs",
    method: "GET",
    pathTemplate: "/api/catalog-variant-bulk-delete-jobs",
    inputSchema: z.object({
    "fields[catalog-variant-bulk-delete-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`status`: `equals`").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"fields[catalog-variant-bulk-delete-job]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "bulk_delete_catalog_variants",
    description: "[POST] Bulk Delete Catalog Variants",
    method: "POST",
    pathTemplate: "/api/catalog-variant-bulk-delete-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-variant-bulk-delete-job"),
  attributes: z.object({
  variants: z.object({
  data: z.array(z.object({
  type: z.literal("catalog-variant"),
  id: z.string()
}))
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_bulk_delete_variants_job",
    description: "[GET] Get Bulk Delete Variants Job",
    method: "GET",
    pathTemplate: "/api/catalog-variant-bulk-delete-jobs/{job_id}",
    inputSchema: z.object({
    "job_id": z.string().describe("ID of the job to retrieve."),
    "fields[catalog-variant-bulk-delete-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"job_id","in":"path","required":true},{"name":"fields[catalog-variant-bulk-delete-job]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_bulk_create_categories_jobs",
    description: "[GET] Get Bulk Create Categories Jobs",
    method: "GET",
    pathTemplate: "/api/catalog-category-bulk-create-jobs",
    inputSchema: z.object({
    "fields[catalog-category-bulk-create-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`status`: `equals`").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"fields[catalog-category-bulk-create-job]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "bulk_create_catalog_categories",
    description: "[POST] Bulk Create Catalog Categories",
    method: "POST",
    pathTemplate: "/api/catalog-category-bulk-create-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-category-bulk-create-job"),
  attributes: z.object({
  categories: z.object({
  data: z.array(z.object({
  type: z.literal("catalog-category"),
  attributes: z.object({
  external_id: z.unknown(),
  name: z.unknown(),
  integration_type: z.unknown().optional(),
  catalog_type: z.unknown().optional()
}),
  relationships: z.object({
  items: z.unknown().optional()
}).optional()
}))
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_bulk_create_categories_job",
    description: "[GET] Get Bulk Create Categories Job",
    method: "GET",
    pathTemplate: "/api/catalog-category-bulk-create-jobs/{job_id}",
    inputSchema: z.object({
    "job_id": z.string().describe("ID of the job to retrieve."),
    "fields[catalog-category-bulk-create-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[catalog-category]": z.array(z.enum(["external_id", "name", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("categories")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"job_id","in":"path","required":true},{"name":"fields[catalog-category-bulk-create-job]","in":"query","required":false},{"name":"fields[catalog-category]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_bulk_update_categories_jobs",
    description: "[GET] Get Bulk Update Categories Jobs",
    method: "GET",
    pathTemplate: "/api/catalog-category-bulk-update-jobs",
    inputSchema: z.object({
    "fields[catalog-category-bulk-update-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`status`: `equals`").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"fields[catalog-category-bulk-update-job]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "bulk_update_catalog_categories",
    description: "[POST] Bulk Update Catalog Categories",
    method: "POST",
    pathTemplate: "/api/catalog-category-bulk-update-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-category-bulk-update-job"),
  attributes: z.object({
  categories: z.object({
  data: z.array(z.object({
  type: z.literal("catalog-category"),
  id: z.string(),
  attributes: z.object({
  name: z.unknown().optional()
}),
  relationships: z.object({
  items: z.unknown().optional()
}).optional()
}))
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_bulk_update_categories_job",
    description: "[GET] Get Bulk Update Categories Job",
    method: "GET",
    pathTemplate: "/api/catalog-category-bulk-update-jobs/{job_id}",
    inputSchema: z.object({
    "job_id": z.string().describe("ID of the job to retrieve."),
    "fields[catalog-category-bulk-update-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[catalog-category]": z.array(z.enum(["external_id", "name", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("categories")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"job_id","in":"path","required":true},{"name":"fields[catalog-category-bulk-update-job]","in":"query","required":false},{"name":"fields[catalog-category]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_bulk_delete_categories_jobs",
    description: "[GET] Get Bulk Delete Categories Jobs",
    method: "GET",
    pathTemplate: "/api/catalog-category-bulk-delete-jobs",
    inputSchema: z.object({
    "fields[catalog-category-bulk-delete-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`status`: `equals`").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"fields[catalog-category-bulk-delete-job]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "bulk_delete_catalog_categories",
    description: "[POST] Bulk Delete Catalog Categories",
    method: "POST",
    pathTemplate: "/api/catalog-category-bulk-delete-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("catalog-category-bulk-delete-job"),
  attributes: z.object({
  categories: z.object({
  data: z.array(z.object({
  type: z.literal("catalog-category"),
  id: z.string()
}))
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_bulk_delete_categories_job",
    description: "[GET] Get Bulk Delete Categories Job",
    method: "GET",
    pathTemplate: "/api/catalog-category-bulk-delete-jobs/{job_id}",
    inputSchema: z.object({
    "job_id": z.string().describe("ID of the job to retrieve."),
    "fields[catalog-category-bulk-delete-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"job_id","in":"path","required":true},{"name":"fields[catalog-category-bulk-delete-job]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_back_in_stock_subscription",
    description: "[POST] Create Back In Stock Subscription",
    method: "POST",
    pathTemplate: "/api/back-in-stock-subscriptions",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("back-in-stock-subscription"),
  attributes: z.object({
  channels: z.array(z.enum(["EMAIL", "PUSH", "SMS", "WHATSAPP"])),
  profile: z.object({
  data: z.object({
  type: z.literal("profile"),
  id: z.string().optional(),
  attributes: z.object({
  email: z.string().optional(),
  phone_number: z.string().optional(),
  external_id: z.string().optional()
})
})
}).optional()
}),
  relationships: z.object({
  variant: z.object({
  data: z.object({
  type: z.literal("catalog-variant"),
  id: z.string()
}).optional()
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_items_for_catalog_category",
    description: "[GET] Get Items for Catalog Category",
    method: "GET",
    pathTemplate: "/api/catalog-categories/{id}/items",
    inputSchema: z.object({
    "id": z.string().describe("The catalog category ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog"),
    "fields[catalog-item]": z.array(z.enum(["external_id", "title", "description", "price", "url", "image_full_url", "image_thumbnail_url", "images", "custom_metadata", "published", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[catalog-variant]": z.array(z.enum(["external_id", "title", "description", "sku", "inventory_policy", "inventory_quantity", "price", "url", "image_full_url", "image_thumbnail_url", "images", "custom_metadata", "published", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`ids`: `any`<br>`category.id`: `equals`<br>`title`:").optional(),
    "include": z.array(z.literal("variants")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created", "-created"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[catalog-item]","in":"query","required":false},{"name":"fields[catalog-variant]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"include","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_item_ids_for_catalog_category",
    description: "[GET] Get Item IDs for Catalog Category",
    method: "GET",
    pathTemplate: "/api/catalog-categories/{id}/relationships/items",
    inputSchema: z.object({
    "id": z.string().describe("The catalog category ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog"),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`ids`: `any`<br>`category.id`: `equals`<br>`title`:").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created", "-created"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "add_items_to_catalog_category",
    description: "[POST] Add Items to Catalog Category",
    method: "POST",
    pathTemplate: "/api/catalog-categories/{id}/relationships/items",
    inputSchema: z.object({
    "id": z.string().describe("The catalog category ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog"),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("catalog-item"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "update_items_for_catalog_category",
    description: "[PATCH] Update Items for Catalog Category",
    method: "PATCH",
    pathTemplate: "/api/catalog-categories/{id}/relationships/items",
    inputSchema: z.object({
    "id": z.string().describe("The catalog category ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog"),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("catalog-item"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "remove_items_from_catalog_category",
    description: "[DELETE] Remove Items from Catalog Category",
    method: "DELETE",
    pathTemplate: "/api/catalog-categories/{id}/relationships/items",
    inputSchema: z.object({
    "id": z.string().describe("The catalog category ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog"),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("catalog-item"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "get_variants_for_catalog_item",
    description: "[GET] Get Variants for Catalog Item",
    method: "GET",
    pathTemplate: "/api/catalog-items/{id}/variants",
    inputSchema: z.object({
    "id": z.string().describe("The catalog item ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog is "),
    "fields[catalog-variant]": z.array(z.enum(["external_id", "title", "description", "sku", "inventory_policy", "inventory_quantity", "price", "url", "image_full_url", "image_thumbnail_url", "images", "custom_metadata", "published", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`ids`: `any`<br>`item.id`: `equals`<br>`sku`: `equa").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created", "-created"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[catalog-variant]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_variant_ids_for_catalog_item",
    description: "[GET] Get Variant IDs for Catalog Item",
    method: "GET",
    pathTemplate: "/api/catalog-items/{id}/relationships/variants",
    inputSchema: z.object({
    "id": z.string().describe("The catalog item ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog is "),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`ids`: `any`<br>`item.id`: `equals`<br>`sku`: `equa").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created", "-created"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_categories_for_catalog_item",
    description: "[GET] Get Categories for Catalog Item",
    method: "GET",
    pathTemplate: "/api/catalog-items/{id}/categories",
    inputSchema: z.object({
    "id": z.string().describe("The catalog item ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog is "),
    "fields[catalog-category]": z.array(z.enum(["external_id", "name", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`ids`: `any`<br>`item.id`: `equals`<br>`name`: `con").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created", "-created"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[catalog-category]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_category_ids_for_catalog_item",
    description: "[GET] Get Category IDs for Catalog Item",
    method: "GET",
    pathTemplate: "/api/catalog-items/{id}/relationships/categories",
    inputSchema: z.object({
    "id": z.string().describe("The catalog item ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog is "),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`ids`: `any`<br>`item.id`: `equals`<br>`name`: `con").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created", "-created"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "add_categories_to_catalog_item",
    description: "[POST] Add Categories to Catalog Item",
    method: "POST",
    pathTemplate: "/api/catalog-items/{id}/relationships/categories",
    inputSchema: z.object({
    "id": z.string().describe("The catalog item ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog is "),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("catalog-category"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "update_categories_for_catalog_item",
    description: "[PATCH] Update Categories for Catalog Item",
    method: "PATCH",
    pathTemplate: "/api/catalog-items/{id}/relationships/categories",
    inputSchema: z.object({
    "id": z.string().describe("The catalog item ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog is "),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("catalog-category"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "remove_categories_from_catalog_item",
    description: "[DELETE] Remove Categories from Catalog Item",
    method: "DELETE",
    pathTemplate: "/api/catalog-items/{id}/relationships/categories",
    inputSchema: z.object({
    "id": z.string().describe("The catalog item ID is a compound ID (string), with format: `{integration}:::{catalog}:::{external_id}`. Currently, the only supported integration type is `$custom`, and the only supported catalog is "),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("catalog-category"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "get_coupons",
    description: "[GET] Get Coupons",
    method: "GET",
    pathTemplate: "/api/coupons",
    inputSchema: z.object({
    "fields[coupon]": z.array(z.enum(["external_id", "description", "monitor_configuration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"fields[coupon]","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_coupon",
    description: "[POST] Create Coupon",
    method: "POST",
    pathTemplate: "/api/coupons",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("coupon"),
  attributes: z.object({
  external_id: z.string(),
  description: z.string().optional(),
  monitor_configuration: z.record(z.unknown()).optional()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_coupon",
    description: "[GET] Get Coupon",
    method: "GET",
    pathTemplate: "/api/coupons/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The internal id of a Coupon is equivalent to its external id stored within an integration."),
    "fields[coupon]": z.array(z.enum(["external_id", "description", "monitor_configuration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[coupon]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_coupon",
    description: "[PATCH] Update Coupon",
    method: "PATCH",
    pathTemplate: "/api/coupons/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The internal id of a Coupon is equivalent to its external id stored within an integration."),
    "body": z.object({
  data: z.object({
  type: z.literal("coupon"),
  id: z.string(),
  attributes: z.object({
  description: z.string().optional(),
  monitor_configuration: z.record(z.unknown()).optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_coupon",
    description: "[DELETE] Delete Coupon",
    method: "DELETE",
    pathTemplate: "/api/coupons/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The internal id of a Coupon is equivalent to its external id stored within an integration.")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_coupon_codes",
    description: "[GET] Get Coupon Codes",
    method: "GET",
    pathTemplate: "/api/coupon-codes",
    inputSchema: z.object({
    "fields[coupon-code]": z.array(z.enum(["unique_code", "expires_at", "status"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[coupon]": z.array(z.enum(["external_id", "description", "monitor_configuration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`expires_at`: `greater-or-equal`, `greater-than`, `"),
    "include": z.array(z.literal("coupon")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"fields[coupon-code]","in":"query","required":false},{"name":"fields[coupon]","in":"query","required":false},{"name":"filter","in":"query","required":true},{"name":"include","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_coupon_code",
    description: "[POST] Create Coupon Code",
    method: "POST",
    pathTemplate: "/api/coupon-codes",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("coupon-code"),
  attributes: z.object({
  unique_code: z.string(),
  expires_at: z.string().optional()
}),
  relationships: z.object({
  coupon: z.object({
  data: z.object({
  type: z.literal("coupon"),
  id: z.string()
}).optional()
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_coupon_code",
    description: "[GET] Get Coupon Code",
    method: "GET",
    pathTemplate: "/api/coupon-codes/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The id of a coupon code is a combination of its unique code and the id of the coupon it is associated with."),
    "fields[coupon-code]": z.array(z.enum(["unique_code", "expires_at", "status"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[coupon]": z.array(z.enum(["external_id", "description", "monitor_configuration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("coupon")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[coupon-code]","in":"query","required":false},{"name":"fields[coupon]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_coupon_code",
    description: "[PATCH] Update Coupon Code",
    method: "PATCH",
    pathTemplate: "/api/coupon-codes/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The id of a coupon code is a combination of its unique code and the id of the coupon it is associated with."),
    "body": z.object({
  data: z.object({
  type: z.literal("coupon-code"),
  id: z.string(),
  attributes: z.object({
  status: z.enum(["ASSIGNED_TO_PROFILE", "DELETING", "PROCESSING", "UNASSIGNED", "USED", "VERSION_NOT_ACTIVE"]).optional(),
  expires_at: z.string().optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_coupon_code",
    description: "[DELETE] Delete Coupon Code",
    method: "DELETE",
    pathTemplate: "/api/coupon-codes/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The id of a coupon code is a combination of its unique code and the id of the coupon it is associated with.")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_bulk_create_coupon_code_jobs",
    description: "[GET] Get Bulk Create Coupon Code Jobs",
    method: "GET",
    pathTemplate: "/api/coupon-code-bulk-create-jobs",
    inputSchema: z.object({
    "fields[coupon-code-bulk-create-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`status`: `equals`").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"fields[coupon-code-bulk-create-job]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "bulk_create_coupon_codes",
    description: "[POST] Bulk Create Coupon Codes",
    method: "POST",
    pathTemplate: "/api/coupon-code-bulk-create-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("coupon-code-bulk-create-job"),
  attributes: z.object({
  "coupon-codes": z.object({
  data: z.array(z.object({
  type: z.literal("coupon-code"),
  attributes: z.object({
  unique_code: z.unknown(),
  expires_at: z.unknown().optional()
}),
  relationships: z.object({
  coupon: z.unknown()
})
}))
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_bulk_create_coupon_codes_job",
    description: "[GET] Get Bulk Create Coupon Codes Job",
    method: "GET",
    pathTemplate: "/api/coupon-code-bulk-create-jobs/{job_id}",
    inputSchema: z.object({
    "job_id": z.string().describe("ID of the job to retrieve."),
    "fields[coupon-code-bulk-create-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "errors", "expires_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[coupon-code]": z.array(z.enum(["unique_code", "expires_at", "status"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("coupon-codes")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"job_id","in":"path","required":true},{"name":"fields[coupon-code-bulk-create-job]","in":"query","required":false},{"name":"fields[coupon-code]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_coupon_for_coupon_code",
    description: "[GET] Get Coupon For Coupon Code",
    method: "GET",
    pathTemplate: "/api/coupon-codes/{id}/coupon",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the coupon to look up the relationship of."),
    "fields[coupon]": z.array(z.enum(["external_id", "description", "monitor_configuration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[coupon]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_coupon_id_for_coupon_code",
    description: "[GET] Get Coupon ID for Coupon Code",
    method: "GET",
    pathTemplate: "/api/coupon-codes/{id}/relationships/coupon",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the coupon to look up the relationship of.")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_coupon_codes_for_coupon",
    description: "[GET] Get Coupon Codes for Coupon",
    method: "GET",
    pathTemplate: "/api/coupons/{id}/coupon-codes",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the coupon to look up the relationship of."),
    "fields[coupon-code]": z.array(z.enum(["unique_code", "expires_at", "status"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`expires_at`: `greater-or-equal`, `greater-than`, `").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[coupon-code]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_coupon_code_ids_for_coupon",
    description: "[GET] Get Coupon Code IDs for Coupon",
    method: "GET",
    pathTemplate: "/api/coupons/{id}/relationships/coupon-codes",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the coupon to look up the relationship of."),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`expires_at`: `greater-or-equal`, `greater-than`, `").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_data_sources",
    description: "[GET] Get Data Sources",
    method: "GET",
    pathTemplate: "/api/data-sources",
    inputSchema: z.object({
    "fields[data-source]": z.array(z.enum(["title", "visibility", "description", "namespace"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional()
  }),
    params: [{"name":"fields[data-source]","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_data_source",
    description: "[POST] Create Data Source",
    method: "POST",
    pathTemplate: "/api/data-sources",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("data-source"),
  attributes: z.object({
  title: z.string(),
  visibility: z.enum(["private", "shared"]).optional(),
  description: z.string().optional(),
  namespace: z.string().optional()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_data_source",
    description: "[GET] Get Data Source",
    method: "GET",
    pathTemplate: "/api/data-sources/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the data source"),
    "fields[data-source]": z.array(z.enum(["title", "visibility", "description", "namespace"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[data-source]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "delete_data_source",
    description: "[DELETE] Delete Data Source",
    method: "DELETE",
    pathTemplate: "/api/data-sources/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the data source to delete")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "bulk_create_data_source_records",
    description: "[POST] Bulk Create Data Source Records",
    method: "POST",
    pathTemplate: "/api/data-source-record-bulk-create-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("data-source-record-bulk-create-job"),
  attributes: z.object({
  "data-source-records": z.object({
  data: z.array(z.object({
  type: z.literal("data-source-record"),
  attributes: z.object({
  record: z.unknown()
})
}))
}).optional()
}),
  relationships: z.object({
  "data-source": z.object({
  data: z.object({
  type: z.literal("data-source"),
  id: z.string()
}).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "create_data_source_record",
    description: "[POST] Create Data Source Record",
    method: "POST",
    pathTemplate: "/api/data-source-record-create-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("data-source-record-create-job"),
  attributes: z.object({
  "data-source-record": z.object({
  data: z.object({
  type: z.literal("data-source-record"),
  attributes: z.object({
  record: z.record(z.unknown())
})
})
})
}),
  relationships: z.object({
  "data-source": z.object({
  data: z.object({
  type: z.literal("data-source"),
  id: z.string()
}).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "request_profile_deletion",
    description: "[POST] Request Profile Deletion",
    method: "POST",
    pathTemplate: "/api/data-privacy-deletion-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("data-privacy-deletion-job"),
  attributes: z.object({
  profile: z.object({
  data: z.object({
  type: z.literal("profile"),
  id: z.string().optional(),
  attributes: z.object({
  email: z.string().optional(),
  phone_number: z.string().optional()
})
})
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_events",
    description: "[GET] Get Events",
    method: "GET",
    pathTemplate: "/api/events",
    inputSchema: z.object({
    "fields[event]": z.array(z.enum(["timestamp", "event_properties", "datetime", "uuid"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[metric]": z.array(z.enum(["name", "created", "updated", "integration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[profile]": z.array(z.enum(["email", "phone_number", "external_id", "first_name", "last_name", "organization", "locale", "title", "image", "created", "updated", "last_event_date", "location", "location.address1", "location.address2", "location.city", "location.country", "location.latitude", "location.longitude", "location.region", "location.zip", "location.timezone", "location.ip", "properties"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`metric_id`: `equals`<br>`profile_id`: `equals`<br>").optional(),
    "include": z.array(z.enum(["attributions", "metric", "profile"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["datetime", "-datetime", "timestamp", "-timestamp"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[event]","in":"query","required":false},{"name":"fields[metric]","in":"query","required":false},{"name":"fields[profile]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"include","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_event",
    description: "[POST] Create Event",
    method: "POST",
    pathTemplate: "/api/events",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("event"),
  attributes: z.object({
  properties: z.record(z.unknown()),
  time: z.string().optional(),
  value: z.number().optional(),
  value_currency: z.string().optional(),
  unique_id: z.string().optional(),
  metric: z.object({
  data: z.object({
  type: z.literal("metric"),
  attributes: z.object({
  name: z.string(),
  service: z.string().optional()
})
})
}),
  profile: z.object({
  data: z.object({
  type: z.literal("profile"),
  id: z.string().optional(),
  attributes: z.object({
  email: z.string().optional(),
  phone_number: z.string().optional(),
  external_id: z.string().optional(),
  anonymous_id: z.string().optional(),
  _kx: z.string().optional(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  organization: z.string().optional(),
  locale: z.string().optional(),
  title: z.string().optional(),
  image: z.string().optional(),
  location: z.object({
  address1: z.unknown().optional(),
  address2: z.unknown().optional(),
  city: z.unknown().optional(),
  country: z.unknown().optional(),
  latitude: z.unknown().optional(),
  longitude: z.unknown().optional(),
  region: z.unknown().optional(),
  zip: z.unknown().optional(),
  timezone: z.unknown().optional(),
  ip: z.unknown().optional()
}).optional(),
  properties: z.record(z.unknown()).optional(),
  meta: z.object({
  patch_properties: z.unknown().optional()
}).optional()
})
})
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_event",
    description: "[GET] Get Event",
    method: "GET",
    pathTemplate: "/api/events/{id}",
    inputSchema: z.object({
    "id": z.string().describe("ID of the event"),
    "fields[event]": z.array(z.enum(["timestamp", "event_properties", "datetime", "uuid"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[metric]": z.array(z.enum(["name", "created", "updated", "integration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[profile]": z.array(z.enum(["email", "phone_number", "external_id", "first_name", "last_name", "organization", "locale", "title", "image", "created", "updated", "last_event_date", "location", "location.address1", "location.address2", "location.city", "location.country", "location.latitude", "location.longitude", "location.region", "location.zip", "location.timezone", "location.ip", "properties"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.enum(["attributions", "metric", "profile"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[event]","in":"query","required":false},{"name":"fields[metric]","in":"query","required":false},{"name":"fields[profile]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "bulk_create_events",
    description: "[POST] Bulk Create Events",
    method: "POST",
    pathTemplate: "/api/event-bulk-create-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("event-bulk-create-job"),
  attributes: z.object({
  "events-bulk-create": z.object({
  data: z.array(z.object({
  type: z.literal("event-bulk-create"),
  attributes: z.object({
  profile: z.unknown(),
  events: z.unknown()
})
}))
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_metric_for_event",
    description: "[GET] Get Metric for Event",
    method: "GET",
    pathTemplate: "/api/events/{id}/metric",
    inputSchema: z.object({
    "id": z.string().describe("ID of the event"),
    "fields[metric]": z.array(z.enum(["name", "created", "updated", "integration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[metric]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_metric_id_for_event",
    description: "[GET] Get Metric ID for Event",
    method: "GET",
    pathTemplate: "/api/events/{id}/relationships/metric",
    inputSchema: z.object({
    "id": z.string().describe("ID of the event")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_profile_for_event",
    description: "[GET] Get Profile for Event",
    method: "GET",
    pathTemplate: "/api/events/{id}/profile",
    inputSchema: z.object({
    "id": z.string().describe("ID of the event"),
    "additional-fields[profile]": z.array(z.enum(["subscriptions", "predictive_analytics"])).describe("Request additional fields not included by default in the response. Supported values: 'subscriptions', 'predictive_analytics'").optional(),
    "fields[profile]": z.array(z.enum(["email", "phone_number", "external_id", "first_name", "last_name", "organization", "locale", "title", "image", "created", "updated", "last_event_date", "location", "location.address1", "location.address2", "location.city", "location.country", "location.latitude", "location.longitude", "location.region", "location.zip", "location.timezone", "location.ip", "properties", "subscriptions", "subscriptions.email", "subscriptions.email.marketing", "subscriptions.email.marketing.can_receive_email_marketing", "subscriptions.email.marketing.consent", "subscriptions.email.marketing.consent_timestamp", "subscriptions.email.marketing.last_updated", "subscriptions.email.marketing.method", "subscriptions.email.marketing.method_detail", "subscriptions.email.marketing.custom_method_detail", "subscriptions.email.marketing.double_optin", "subscriptions.email.marketing.suppression", "subscriptions.email.marketing.list_suppressions", "subscriptions.sms", "subscriptions.sms.marketing", "subscriptions.sms.marketing.can_receive_sms_marketing", "subscriptions.sms.marketing.consent", "subscriptions.sms.marketing.consent_timestamp", "subscriptions.sms.marketing.method", "subscriptions.sms.marketing.method_detail", "subscriptions.sms.marketing.last_updated", "subscriptions.sms.transactional", "subscriptions.sms.transactional.can_receive_sms_transactional", "subscriptions.sms.transactional.consent", "subscriptions.sms.transactional.consent_timestamp", "subscriptions.sms.transactional.method", "subscriptions.sms.transactional.method_detail", "subscriptions.sms.transactional.last_updated", "subscriptions.mobile_push", "subscriptions.mobile_push.marketing", "subscriptions.mobile_push.marketing.can_receive_push_marketing", "subscriptions.mobile_push.marketing.consent", "subscriptions.mobile_push.marketing.consent_timestamp", "subscriptions.whatsapp", "subscriptions.whatsapp.marketing", "subscriptions.whatsapp.marketing.consent", "subscriptions.whatsapp.marketing.consent_timestamp", "subscriptions.whatsapp.marketing.last_updated", "subscriptions.whatsapp.marketing.created_timestamp", "subscriptions.whatsapp.marketing.metadata", "subscriptions.whatsapp.marketing.can_receive", "subscriptions.whatsapp.marketing.valid_until", "subscriptions.whatsapp.marketing.phone_number", "subscriptions.whatsapp.transactional", "subscriptions.whatsapp.transactional.consent", "subscriptions.whatsapp.transactional.consent_timestamp", "subscriptions.whatsapp.transactional.last_updated", "subscriptions.whatsapp.transactional.created_timestamp", "subscriptions.whatsapp.transactional.metadata", "subscriptions.whatsapp.transactional.can_receive", "subscriptions.whatsapp.transactional.valid_until", "subscriptions.whatsapp.transactional.phone_number", "subscriptions.whatsapp.conversational", "subscriptions.whatsapp.conversational.consent", "subscriptions.whatsapp.conversational.consent_timestamp", "subscriptions.whatsapp.conversational.last_updated", "subscriptions.whatsapp.conversational.created_timestamp", "subscriptions.whatsapp.conversational.metadata", "subscriptions.whatsapp.conversational.can_receive", "subscriptions.whatsapp.conversational.valid_until", "subscriptions.whatsapp.conversational.phone_number", "predictive_analytics", "predictive_analytics.historic_clv", "predictive_analytics.predicted_clv", "predictive_analytics.total_clv", "predictive_analytics.historic_number_of_orders", "predictive_analytics.predicted_number_of_orders", "predictive_analytics.average_days_between_orders", "predictive_analytics.average_order_value", "predictive_analytics.churn_probability", "predictive_analytics.expected_date_of_next_order", "predictive_analytics.ranked_channel_affinity"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"additional-fields[profile]","in":"query","required":false},{"name":"fields[profile]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_profile_id_for_event",
    description: "[GET] Get Profile ID for Event",
    method: "GET",
    pathTemplate: "/api/events/{id}/relationships/profile",
    inputSchema: z.object({
    "id": z.string().describe("ID of the event")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_flows",
    description: "[GET] Get Flows",
    method: "GET",
    pathTemplate: "/api/flows",
    inputSchema: z.object({
    "fields[flow-action]": z.array(z.enum(["created", "updated", "definition", "definition.id", "definition.temporary_id", "definition.type", "definition.links", "definition.links.next_if_true", "definition.links.next_if_false", "definition.data", "definition.data.action_output_filter", "definition.data.action_output_filter.condition_groups", "definition.links.next", "definition.data.profile_filter", "definition.data.profile_filter.condition_groups", "definition.data.message", "definition.data.message.from_email", "definition.data.message.from_label", "definition.data.message.reply_to_email", "definition.data.message.cc_email", "definition.data.message.bcc_email", "definition.data.message.subject_line", "definition.data.message.preview_text", "definition.data.message.template_id", "definition.data.message.smart_sending_enabled", "definition.data.message.transactional", "definition.data.message.add_tracking_params", "definition.data.message.custom_tracking_params", "definition.data.message.additional_filters", "definition.data.message.additional_filters.condition_groups", "definition.data.message.name", "definition.data.message.id", "definition.data.status", "definition.data.message.title", "definition.data.message.body", "definition.data.message.sound", "definition.data.message.badge", "definition.data.message.badge_options", "definition.data.message.badge_options.badge_config", "definition.data.message.badge_options.value", "definition.data.message.badge_options.set_from_property", "definition.data.message.image_id", "definition.data.message.dynamic_image", "definition.data.message.video_asset_id", "definition.data.message.on_open", "definition.data.message.ios_link", "definition.data.message.android_link", "definition.data.message.push_type", "definition.data.message.kv_pairs", "definition.data.message.conversion_metric_id", "definition.data.message.shorten_links", "definition.data.message.include_contact_card", "definition.data.message.add_org_prefix", "definition.data.message.add_info_link", "definition.data.message.add_opt_out_language", "definition.data.message.sms_quiet_hours_enabled", "definition.data.message.url", "definition.data.message.headers", "definition.data.message.to_emails", "definition.data.message.vendor_id", "definition.data.unit", "definition.data.value", "definition.data.secondary_value", "definition.data.timezone", "definition.data.delay_until_time", "definition.data.delay_until_weekdays", "definition.data.trigger_filter", "definition.data.trigger_filter.condition_groups", "definition.data.trigger_id", "definition.data.trigger_type", "definition.data.trigger_subtype", "definition.data.profile_operations", "definition.data.target_time", "definition.data.target_days", "definition.data.experiment_status", "definition.data.main_action", "definition.data.main_action.id", "definition.data.main_action.temporary_id", "definition.data.main_action.type", "definition.data.main_action.links", "definition.data.main_action.links.next", "definition.data.main_action.data", "definition.data.main_action.data.message", "definition.data.main_action.data.message.from_email", "definition.data.main_action.data.message.from_label", "definition.data.main_action.data.message.reply_to_email", "definition.data.main_action.data.message.cc_email", "definition.data.main_action.data.message.bcc_email", "definition.data.main_action.data.message.subject_line", "definition.data.main_action.data.message.preview_text", "definition.data.main_action.data.message.template_id", "definition.data.main_action.data.message.smart_sending_enabled", "definition.data.main_action.data.message.transactional", "definition.data.main_action.data.message.add_tracking_params", "definition.data.main_action.data.message.custom_tracking_params", "definition.data.main_action.data.message.additional_filters", "definition.data.main_action.data.message.additional_filters.condition_groups", "definition.data.main_action.data.message.name", "definition.data.main_action.data.message.id", "definition.data.main_action.data.status", "definition.data.main_action.data.message.body", "definition.data.main_action.data.message.image_id", "definition.data.main_action.data.message.dynamic_image", "definition.data.main_action.data.message.shorten_links", "definition.data.main_action.data.message.include_contact_card", "definition.data.main_action.data.message.add_org_prefix", "definition.data.main_action.data.message.add_info_link", "definition.data.main_action.data.message.add_opt_out_language", "definition.data.main_action.data.message.sms_quiet_hours_enabled", "definition.data.current_experiment", "definition.data.current_experiment.id", "definition.data.current_experiment.name", "definition.data.current_experiment.variations", "definition.data.current_experiment.allocations", "definition.data.current_experiment.started", "definition.data.current_experiment.winner_metric", "definition.data.current_experiment.automatic_winner_selection_settings", "definition.data.current_experiment.automatic_winner_selection_settings.enabled", "definition.data.current_experiment.automatic_winner_selection_settings.automatic_end_date", "definition.data.current_experiment.automatic_winner_selection_settings.automatic_end_statistical_certainty", "definition.data.service_configuration", "definition.data.service_configuration.service_method_type", "definition.data.service_configuration.report_id", "definition.data.service_configuration.event_key", "definition.data.service_configuration.event_payload", "definition.data.service_configuration.tracking_company_id", "definition.data.branches", "definition.data.name", "definition.data.on_execution", "definition.data.list_id"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[flow]": z.array(z.enum(["name", "status", "archived", "created", "updated", "trigger_type"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`id`: `any`<br>`name`: `contains`, `ends-with`, `eq").optional(),
    "include": z.array(z.enum(["flow-actions", "tags"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 50. Min: 1. Max: 50.").optional(),
    "sort": z.enum(["created", "-created", "id", "-id", "name", "-name", "status", "-status", "trigger_type", "-trigger_type", "updated", "-updated"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[flow-action]","in":"query","required":false},{"name":"fields[flow]","in":"query","required":false},{"name":"fields[tag]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"include","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_flow",
    description: "[POST] Create Flow",
    method: "POST",
    pathTemplate: "/api/flows",
    inputSchema: z.object({
    "additional-fields[flow]": z.array(z.literal("definition")).describe("Request additional fields not included by default in the response. Supported values: 'definition'").optional(),
    "body": z.object({
  data: z.object({
  type: z.literal("flow"),
  attributes: z.object({
  name: z.string(),
  definition: z.object({
  triggers: z.array(z.union([z.object({
  type: z.unknown(),
  id: z.unknown().optional()
}), z.object({
  type: z.unknown(),
  id: z.unknown().optional()
}), z.object({
  type: z.unknown(),
  id: z.unknown().optional(),
  trigger_filter: z.unknown().optional()
}), z.object({
  type: z.unknown(),
  date_field_type: z.unknown(),
  date_profile_property: z.unknown(),
  timedelta_unit_before_date: z.unknown().optional(),
  timedelta_value_before_date: z.unknown(),
  recurrence_frequency: z.unknown().optional(),
  timezone: z.unknown().optional(),
  trigger_time: z.unknown(),
  trigger_days: z.unknown().optional()
}), z.object({
  type: z.unknown(),
  trigger_filter: z.unknown(),
  price_drop_amount_value: z.unknown(),
  price_drop_amount_unit: z.unknown().optional(),
  audience: z.unknown(),
  timeframe_days: z.unknown().optional(),
  currency_type: z.unknown().optional()
}), z.object({
  type: z.unknown(),
  product_level: z.unknown(),
  trigger_filter: z.unknown(),
  inventory_count: z.unknown(),
  audience: z.unknown(),
  timeframe_days: z.unknown().optional()
})])),
  profile_filter: z.object({
  condition_groups: z.array(z.object({
  conditions: z.unknown()
}))
}).optional(),
  actions: z.array(z.union([z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  type: z.unknown(),
  links: z.unknown().optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.unknown().optional(),
  temporary_id: z.unknown().optional(),
  data: z.unknown(),
  type: z.unknown(),
  links: z.unknown().optional()
})])),
  entry_action_id: z.string(),
  reentry_criteria: z.object({
  duration: z.number(),
  unit: z.union([z.enum(["day", "hour", "week"]), z.literal("alltime")])
}).optional()
})
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"additional-fields[flow]","in":"query","required":false}],
    hasBody: true,
  },
  {
    name: "get_flow",
    description: "[GET] Get Flow",
    method: "GET",
    pathTemplate: "/api/flows/{id}",
    inputSchema: z.object({
    "id": z.string(),
    "additional-fields[flow]": z.array(z.literal("definition")).describe("Request additional fields not included by default in the response. Supported values: 'definition'").optional(),
    "fields[flow-action]": z.array(z.enum(["created", "updated", "definition", "definition.id", "definition.temporary_id", "definition.type", "definition.links", "definition.links.next_if_true", "definition.links.next_if_false", "definition.data", "definition.data.action_output_filter", "definition.data.action_output_filter.condition_groups", "definition.links.next", "definition.data.profile_filter", "definition.data.profile_filter.condition_groups", "definition.data.message", "definition.data.message.from_email", "definition.data.message.from_label", "definition.data.message.reply_to_email", "definition.data.message.cc_email", "definition.data.message.bcc_email", "definition.data.message.subject_line", "definition.data.message.preview_text", "definition.data.message.template_id", "definition.data.message.smart_sending_enabled", "definition.data.message.transactional", "definition.data.message.add_tracking_params", "definition.data.message.custom_tracking_params", "definition.data.message.additional_filters", "definition.data.message.additional_filters.condition_groups", "definition.data.message.name", "definition.data.message.id", "definition.data.status", "definition.data.message.title", "definition.data.message.body", "definition.data.message.sound", "definition.data.message.badge", "definition.data.message.badge_options", "definition.data.message.badge_options.badge_config", "definition.data.message.badge_options.value", "definition.data.message.badge_options.set_from_property", "definition.data.message.image_id", "definition.data.message.dynamic_image", "definition.data.message.video_asset_id", "definition.data.message.on_open", "definition.data.message.ios_link", "definition.data.message.android_link", "definition.data.message.push_type", "definition.data.message.kv_pairs", "definition.data.message.conversion_metric_id", "definition.data.message.shorten_links", "definition.data.message.include_contact_card", "definition.data.message.add_org_prefix", "definition.data.message.add_info_link", "definition.data.message.add_opt_out_language", "definition.data.message.sms_quiet_hours_enabled", "definition.data.message.url", "definition.data.message.headers", "definition.data.message.to_emails", "definition.data.message.vendor_id", "definition.data.unit", "definition.data.value", "definition.data.secondary_value", "definition.data.timezone", "definition.data.delay_until_time", "definition.data.delay_until_weekdays", "definition.data.trigger_filter", "definition.data.trigger_filter.condition_groups", "definition.data.trigger_id", "definition.data.trigger_type", "definition.data.trigger_subtype", "definition.data.profile_operations", "definition.data.target_time", "definition.data.target_days", "definition.data.experiment_status", "definition.data.main_action", "definition.data.main_action.id", "definition.data.main_action.temporary_id", "definition.data.main_action.type", "definition.data.main_action.links", "definition.data.main_action.links.next", "definition.data.main_action.data", "definition.data.main_action.data.message", "definition.data.main_action.data.message.from_email", "definition.data.main_action.data.message.from_label", "definition.data.main_action.data.message.reply_to_email", "definition.data.main_action.data.message.cc_email", "definition.data.main_action.data.message.bcc_email", "definition.data.main_action.data.message.subject_line", "definition.data.main_action.data.message.preview_text", "definition.data.main_action.data.message.template_id", "definition.data.main_action.data.message.smart_sending_enabled", "definition.data.main_action.data.message.transactional", "definition.data.main_action.data.message.add_tracking_params", "definition.data.main_action.data.message.custom_tracking_params", "definition.data.main_action.data.message.additional_filters", "definition.data.main_action.data.message.additional_filters.condition_groups", "definition.data.main_action.data.message.name", "definition.data.main_action.data.message.id", "definition.data.main_action.data.status", "definition.data.main_action.data.message.body", "definition.data.main_action.data.message.image_id", "definition.data.main_action.data.message.dynamic_image", "definition.data.main_action.data.message.shorten_links", "definition.data.main_action.data.message.include_contact_card", "definition.data.main_action.data.message.add_org_prefix", "definition.data.main_action.data.message.add_info_link", "definition.data.main_action.data.message.add_opt_out_language", "definition.data.main_action.data.message.sms_quiet_hours_enabled", "definition.data.current_experiment", "definition.data.current_experiment.id", "definition.data.current_experiment.name", "definition.data.current_experiment.variations", "definition.data.current_experiment.allocations", "definition.data.current_experiment.started", "definition.data.current_experiment.winner_metric", "definition.data.current_experiment.automatic_winner_selection_settings", "definition.data.current_experiment.automatic_winner_selection_settings.enabled", "definition.data.current_experiment.automatic_winner_selection_settings.automatic_end_date", "definition.data.current_experiment.automatic_winner_selection_settings.automatic_end_statistical_certainty", "definition.data.service_configuration", "definition.data.service_configuration.service_method_type", "definition.data.service_configuration.report_id", "definition.data.service_configuration.event_key", "definition.data.service_configuration.event_payload", "definition.data.service_configuration.tracking_company_id", "definition.data.branches", "definition.data.name", "definition.data.on_execution", "definition.data.list_id"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[flow]": z.array(z.enum(["name", "status", "archived", "created", "updated", "trigger_type", "definition", "definition.triggers", "definition.profile_filter", "definition.profile_filter.condition_groups", "definition.actions", "definition.entry_action_id", "definition.reentry_criteria", "definition.reentry_criteria.duration", "definition.reentry_criteria.unit"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.enum(["flow-actions", "tags"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"additional-fields[flow]","in":"query","required":false},{"name":"fields[flow-action]","in":"query","required":false},{"name":"fields[flow]","in":"query","required":false},{"name":"fields[tag]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_flow",
    description: "[PATCH] Update Flow Status",
    method: "PATCH",
    pathTemplate: "/api/flows/{id}",
    inputSchema: z.object({
    "id": z.string().describe("ID of the Flow to update. Ex: XVTP5Q"),
    "body": z.object({
  data: z.object({
  type: z.literal("flow"),
  id: z.string(),
  attributes: z.object({
  status: z.string()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_flow",
    description: "[DELETE] Delete Flow",
    method: "DELETE",
    pathTemplate: "/api/flows/{id}",
    inputSchema: z.object({
    "id": z.string().describe("ID of the Flow to delete. Ex: XVTP5Q")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_flow_action",
    description: "[GET] Get Flow Action",
    method: "GET",
    pathTemplate: "/api/flow-actions/{id}",
    inputSchema: z.object({
    "id": z.string(),
    "fields[flow-action]": z.array(z.enum(["created", "updated", "definition", "definition.id", "definition.temporary_id", "definition.type", "definition.links", "definition.links.next_if_true", "definition.links.next_if_false", "definition.data", "definition.data.action_output_filter", "definition.data.action_output_filter.condition_groups", "definition.links.next", "definition.data.profile_filter", "definition.data.profile_filter.condition_groups", "definition.data.message", "definition.data.message.from_email", "definition.data.message.from_label", "definition.data.message.reply_to_email", "definition.data.message.cc_email", "definition.data.message.bcc_email", "definition.data.message.subject_line", "definition.data.message.preview_text", "definition.data.message.template_id", "definition.data.message.smart_sending_enabled", "definition.data.message.transactional", "definition.data.message.add_tracking_params", "definition.data.message.custom_tracking_params", "definition.data.message.additional_filters", "definition.data.message.additional_filters.condition_groups", "definition.data.message.name", "definition.data.message.id", "definition.data.status", "definition.data.message.title", "definition.data.message.body", "definition.data.message.sound", "definition.data.message.badge", "definition.data.message.badge_options", "definition.data.message.badge_options.badge_config", "definition.data.message.badge_options.value", "definition.data.message.badge_options.set_from_property", "definition.data.message.image_id", "definition.data.message.dynamic_image", "definition.data.message.video_asset_id", "definition.data.message.on_open", "definition.data.message.ios_link", "definition.data.message.android_link", "definition.data.message.push_type", "definition.data.message.kv_pairs", "definition.data.message.conversion_metric_id", "definition.data.message.shorten_links", "definition.data.message.include_contact_card", "definition.data.message.add_org_prefix", "definition.data.message.add_info_link", "definition.data.message.add_opt_out_language", "definition.data.message.sms_quiet_hours_enabled", "definition.data.message.url", "definition.data.message.headers", "definition.data.message.to_emails", "definition.data.message.vendor_id", "definition.data.unit", "definition.data.value", "definition.data.secondary_value", "definition.data.timezone", "definition.data.delay_until_time", "definition.data.delay_until_weekdays", "definition.data.trigger_filter", "definition.data.trigger_filter.condition_groups", "definition.data.trigger_id", "definition.data.trigger_type", "definition.data.trigger_subtype", "definition.data.profile_operations", "definition.data.target_time", "definition.data.target_days", "definition.data.experiment_status", "definition.data.main_action", "definition.data.main_action.id", "definition.data.main_action.temporary_id", "definition.data.main_action.type", "definition.data.main_action.links", "definition.data.main_action.links.next", "definition.data.main_action.data", "definition.data.main_action.data.message", "definition.data.main_action.data.message.from_email", "definition.data.main_action.data.message.from_label", "definition.data.main_action.data.message.reply_to_email", "definition.data.main_action.data.message.cc_email", "definition.data.main_action.data.message.bcc_email", "definition.data.main_action.data.message.subject_line", "definition.data.main_action.data.message.preview_text", "definition.data.main_action.data.message.template_id", "definition.data.main_action.data.message.smart_sending_enabled", "definition.data.main_action.data.message.transactional", "definition.data.main_action.data.message.add_tracking_params", "definition.data.main_action.data.message.custom_tracking_params", "definition.data.main_action.data.message.additional_filters", "definition.data.main_action.data.message.additional_filters.condition_groups", "definition.data.main_action.data.message.name", "definition.data.main_action.data.message.id", "definition.data.main_action.data.status", "definition.data.main_action.data.message.body", "definition.data.main_action.data.message.image_id", "definition.data.main_action.data.message.dynamic_image", "definition.data.main_action.data.message.shorten_links", "definition.data.main_action.data.message.include_contact_card", "definition.data.main_action.data.message.add_org_prefix", "definition.data.main_action.data.message.add_info_link", "definition.data.main_action.data.message.add_opt_out_language", "definition.data.main_action.data.message.sms_quiet_hours_enabled", "definition.data.current_experiment", "definition.data.current_experiment.id", "definition.data.current_experiment.name", "definition.data.current_experiment.variations", "definition.data.current_experiment.allocations", "definition.data.current_experiment.started", "definition.data.current_experiment.winner_metric", "definition.data.current_experiment.automatic_winner_selection_settings", "definition.data.current_experiment.automatic_winner_selection_settings.enabled", "definition.data.current_experiment.automatic_winner_selection_settings.automatic_end_date", "definition.data.current_experiment.automatic_winner_selection_settings.automatic_end_statistical_certainty", "definition.data.service_configuration", "definition.data.service_configuration.service_method_type", "definition.data.service_configuration.report_id", "definition.data.service_configuration.event_key", "definition.data.service_configuration.event_payload", "definition.data.service_configuration.tracking_company_id", "definition.data.branches", "definition.data.name", "definition.data.on_execution", "definition.data.list_id"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[flow-message]": z.array(z.enum(["channel", "created", "updated", "definition", "definition.from_email", "definition.from_label", "definition.reply_to_email", "definition.cc_email", "definition.bcc_email", "definition.subject_line", "definition.preview_text", "definition.template_id", "definition.smart_sending_enabled", "definition.transactional", "definition.add_tracking_params", "definition.custom_tracking_params", "definition.additional_filters", "definition.additional_filters.condition_groups", "definition.name", "definition.id", "definition.to_emails", "definition.title", "definition.body", "definition.sound", "definition.badge", "definition.badge_options", "definition.badge_options.badge_config", "definition.badge_options.value", "definition.badge_options.set_from_property", "definition.image_id", "definition.dynamic_image", "definition.video_asset_id", "definition.on_open", "definition.ios_link", "definition.android_link", "definition.push_type", "definition.kv_pairs", "definition.conversion_metric_id", "definition.shorten_links", "definition.include_contact_card", "definition.add_org_prefix", "definition.add_info_link", "definition.add_opt_out_language", "definition.sms_quiet_hours_enabled", "definition.url", "definition.headers", "definition.vendor_id"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[flow]": z.array(z.enum(["name", "status", "archived", "created", "updated", "trigger_type"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.enum(["flow", "flow-messages"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[flow-action]","in":"query","required":false},{"name":"fields[flow-message]","in":"query","required":false},{"name":"fields[flow]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_flow_action",
    description: "[PATCH] Update Flow Action",
    method: "PATCH",
    pathTemplate: "/api/flow-actions/{id}",
    inputSchema: z.object({
    "id": z.string(),
    "body": z.object({
  data: z.object({
  type: z.literal("flow-action"),
  id: z.string(),
  attributes: z.object({
  definition: z.union([z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("action-output-split"),
  links: z.object({
  next_if_true: z.string(),
  next_if_false: z.string()
}).optional(),
  data: z.object({
  action_output_filter: z.object({
  condition_groups: z.unknown()
})
}).optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("back-in-stock-delay"),
  links: z.object({
  next: z.string()
}).optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("conditional-split"),
  links: z.object({
  next_if_true: z.string(),
  next_if_false: z.string()
}).optional(),
  data: z.object({
  profile_filter: z.object({
  condition_groups: z.unknown()
})
}).optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("content-experiment"),
  links: z.object({
  next: z.string()
}).optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("send-email"),
  links: z.object({
  next: z.string()
}).optional(),
  data: z.object({
  message: z.object({
  from_email: z.unknown(),
  from_label: z.unknown(),
  reply_to_email: z.unknown(),
  cc_email: z.unknown(),
  bcc_email: z.unknown(),
  subject_line: z.unknown(),
  preview_text: z.unknown(),
  template_id: z.unknown().optional(),
  smart_sending_enabled: z.unknown().optional(),
  transactional: z.unknown().optional(),
  add_tracking_params: z.unknown().optional(),
  custom_tracking_params: z.unknown().optional(),
  additional_filters: z.unknown().optional(),
  name: z.unknown().optional(),
  id: z.unknown().optional()
}).optional(),
  status: z.enum(["disabled", "draft", "live", "manual"]).optional()
}).optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("send-mobile-push"),
  links: z.object({
  next: z.string()
}).optional(),
  data: z.object({
  message: z.object({
  title: z.unknown().optional(),
  body: z.unknown(),
  sound: z.unknown().optional(),
  badge: z.unknown().optional(),
  badge_options: z.unknown().optional(),
  image_id: z.unknown().optional(),
  dynamic_image: z.unknown().optional(),
  video_asset_id: z.unknown().optional(),
  on_open: z.unknown().optional(),
  ios_link: z.unknown().optional(),
  android_link: z.unknown().optional(),
  push_type: z.unknown().optional(),
  kv_pairs: z.unknown().optional(),
  conversion_metric_id: z.unknown().optional(),
  smart_sending_enabled: z.unknown().optional(),
  additional_filters: z.unknown().optional(),
  name: z.unknown().optional(),
  id: z.unknown().optional()
}).optional(),
  status: z.enum(["disabled", "draft", "live", "manual"]).optional()
}).optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("send-sms"),
  links: z.object({
  next: z.string()
}).optional(),
  data: z.object({
  message: z.object({
  body: z.unknown(),
  image_id: z.unknown().optional(),
  dynamic_image: z.unknown().optional(),
  shorten_links: z.unknown().optional(),
  include_contact_card: z.unknown().optional(),
  add_org_prefix: z.unknown().optional(),
  add_info_link: z.unknown().optional(),
  add_opt_out_language: z.unknown().optional(),
  smart_sending_enabled: z.unknown().optional(),
  sms_quiet_hours_enabled: z.unknown().optional(),
  transactional: z.unknown().optional(),
  add_tracking_params: z.unknown().optional(),
  custom_tracking_params: z.unknown().optional(),
  template_id: z.unknown().optional(),
  additional_filters: z.unknown().optional(),
  name: z.unknown().optional(),
  id: z.unknown().optional()
}).optional(),
  status: z.enum(["disabled", "draft", "live", "manual"]).optional()
}).optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("send-webhook"),
  links: z.object({
  next: z.string()
}).optional(),
  data: z.object({
  message: z.object({
  url: z.unknown(),
  headers: z.unknown().optional(),
  body: z.unknown().optional(),
  name: z.unknown().optional(),
  id: z.unknown().optional()
}),
  status: z.enum(["disabled", "draft", "live", "manual"]).optional()
}).optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("send-internal-alert"),
  links: z.object({
  next: z.string()
}).optional(),
  data: z.object({
  message: z.object({
  from_email: z.unknown(),
  from_label: z.unknown(),
  to_emails: z.unknown(),
  subject_line: z.unknown(),
  template_id: z.unknown().optional(),
  name: z.unknown().optional(),
  id: z.unknown().optional()
}),
  status: z.enum(["disabled", "draft", "live", "manual"]).optional()
}).optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("send-whatsapp"),
  links: z.object({
  next: z.string()
}).optional(),
  data: z.object({
  message: z.object({
  id: z.unknown().optional(),
  name: z.unknown().optional(),
  vendor_id: z.unknown().optional(),
  smart_sending_enabled: z.unknown().optional(),
  transactional: z.unknown().optional(),
  add_tracking_params: z.unknown().optional(),
  additional_filters: z.unknown().optional()
}).optional(),
  status: z.enum(["disabled", "draft", "live", "manual"]).optional()
}).optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("time-delay"),
  links: z.object({
  next: z.string()
}).optional(),
  data: z.object({
  unit: z.enum(["days", "hours", "minutes"]).optional(),
  value: z.number(),
  secondary_value: z.number().optional(),
  timezone: z.enum(["Africa/Abidjan", "Africa/Accra", "Africa/Addis_Ababa", "Africa/Algiers", "Africa/Asmara", "Africa/Bamako", "Africa/Bangui", "Africa/Banjul", "Africa/Bissau", "Africa/Blantyre", "Africa/Brazzaville", "Africa/Bujumbura", "Africa/Cairo", "Africa/Casablanca", "Africa/Ceuta", "Africa/Conakry", "Africa/Dakar", "Africa/Dar_es_Salaam", "Africa/Djibouti", "Africa/Douala", "Africa/El_Aaiun", "Africa/Freetown", "Africa/Gaborone", "Africa/Harare", "Africa/Johannesburg", "Africa/Juba", "Africa/Kampala", "Africa/Khartoum", "Africa/Kigali", "Africa/Kinshasa", "Africa/Lagos", "Africa/Libreville", "Africa/Lome", "Africa/Luanda", "Africa/Lubumbashi", "Africa/Lusaka", "Africa/Malabo", "Africa/Maputo", "Africa/Maseru", "Africa/Mbabane", "Africa/Mogadishu", "Africa/Monrovia", "Africa/Nairobi", "Africa/Ndjamena", "Africa/Niamey", "Africa/Nouakchott", "Africa/Ouagadougou", "Africa/Porto-Novo", "Africa/Sao_Tome", "Africa/Tripoli", "Africa/Tunis", "Africa/Windhoek", "America/Adak", "America/Anchorage", "America/Anguilla", "America/Antigua", "America/Araguaina", "America/Argentina/Buenos_Aires", "America/Argentina/Catamarca", "America/Argentina/Cordoba", "America/Argentina/Jujuy", "America/Argentina/La_Rioja", "America/Argentina/Mendoza", "America/Argentina/Rio_Gallegos", "America/Argentina/Salta", "America/Argentina/San_Juan", "America/Argentina/San_Luis", "America/Argentina/Tucuman", "America/Argentina/Ushuaia", "America/Aruba", "America/Asuncion", "America/Atikokan", "America/Bahia", "America/Bahia_Banderas", "America/Barbados", "America/Belem", "America/Belize", "America/Blanc-Sablon", "America/Boa_Vista", "America/Bogota", "America/Boise", "America/Cambridge_Bay", "America/Campo_Grande", "America/Cancun", "America/Caracas", "America/Cayenne", "America/Cayman", "America/Chicago", "America/Chihuahua", "America/Ciudad_Juarez", "America/Costa_Rica", "America/Creston", "America/Cuiaba", "America/Curacao", "America/Danmarkshavn", "America/Dawson", "America/Dawson_Creek", "America/Denver", "America/Detroit", "America/Dominica", "America/Edmonton", "America/Eirunepe", "America/El_Salvador", "America/Fort_Nelson", "America/Fortaleza", "America/Glace_Bay", "America/Goose_Bay", "America/Grand_Turk", "America/Grenada", "America/Guadeloupe", "America/Guatemala", "America/Guayaquil", "America/Guyana", "America/Halifax", "America/Havana", "America/Hermosillo", "America/Indiana/Indianapolis", "America/Indiana/Knox", "America/Indiana/Marengo", "America/Indiana/Petersburg", "America/Indiana/Tell_City", "America/Indiana/Vevay", "America/Indiana/Vincennes", "America/Indiana/Winamac", "America/Inuvik", "America/Iqaluit", "America/Jamaica", "America/Juneau", "America/Kentucky/Louisville", "America/Kentucky/Monticello", "America/Kralendijk", "America/La_Paz", "America/Lima", "America/Los_Angeles", "America/Lower_Princes", "America/Maceio", "America/Managua", "America/Manaus", "America/Marigot", "America/Martinique", "America/Matamoros", "America/Mazatlan", "America/Menominee", "America/Merida", "America/Metlakatla", "America/Mexico_City", "America/Miquelon", "America/Moncton", "America/Monterrey", "America/Montevideo", "America/Montserrat", "America/Nassau", "America/New_York", "America/Nome", "America/Noronha", "America/North_Dakota/Beulah", "America/North_Dakota/Center", "America/North_Dakota/New_Salem", "America/Nuuk", "America/Ojinaga", "America/Panama", "America/Paramaribo", "America/Phoenix", "America/Port-au-Prince", "America/Port_of_Spain", "America/Porto_Velho", "America/Puerto_Rico", "America/Punta_Arenas", "America/Rankin_Inlet", "America/Recife", "America/Regina", "America/Resolute", "America/Rio_Branco", "America/Santarem", "America/Santiago", "America/Santo_Domingo", "America/Sao_Paulo", "America/Scoresbysund", "America/Sitka", "America/St_Barthelemy", "America/St_Johns", "America/St_Kitts", "America/St_Lucia", "America/St_Thomas", "America/St_Vincent", "America/Swift_Current", "America/Tegucigalpa", "America/Thule", "America/Tijuana", "America/Toronto", "America/Tortola", "America/Vancouver", "America/Whitehorse", "America/Winnipeg", "America/Yakutat", "Antarctica/Casey", "Antarctica/Davis", "Antarctica/DumontDUrville", "Antarctica/Macquarie", "Antarctica/Mawson", "Antarctica/McMurdo", "Antarctica/Palmer", "Antarctica/Rothera", "Antarctica/Syowa", "Antarctica/Troll", "Antarctica/Vostok", "Arctic/Longyearbyen", "Asia/Aden", "Asia/Almaty", "Asia/Amman", "Asia/Anadyr", "Asia/Aqtau", "Asia/Aqtobe", "Asia/Ashgabat", "Asia/Atyrau", "Asia/Baghdad", "Asia/Bahrain", "Asia/Baku", "Asia/Bangkok", "Asia/Barnaul", "Asia/Beirut", "Asia/Bishkek", "Asia/Brunei", "Asia/Chita", "Asia/Choibalsan", "Asia/Colombo", "Asia/Damascus", "Asia/Dhaka", "Asia/Dili", "Asia/Dubai", "Asia/Dushanbe", "Asia/Famagusta", "Asia/Gaza", "Asia/Hebron", "Asia/Ho_Chi_Minh", "Asia/Hong_Kong", "Asia/Hovd", "Asia/Irkutsk", "Asia/Jakarta", "Asia/Jayapura", "Asia/Jerusalem", "Asia/Kabul", "Asia/Kamchatka", "Asia/Karachi", "Asia/Kathmandu", "Asia/Khandyga", "Asia/Kolkata", "Asia/Krasnoyarsk", "Asia/Kuala_Lumpur", "Asia/Kuching", "Asia/Kuwait", "Asia/Macau", "Asia/Magadan", "Asia/Makassar", "Asia/Manila", "Asia/Muscat", "Asia/Nicosia", "Asia/Novokuznetsk", "Asia/Novosibirsk", "Asia/Omsk", "Asia/Oral", "Asia/Phnom_Penh", "Asia/Pontianak", "Asia/Pyongyang", "Asia/Qatar", "Asia/Qostanay", "Asia/Qyzylorda", "Asia/Riyadh", "Asia/Sakhalin", "Asia/Samarkand", "Asia/Seoul", "Asia/Shanghai", "Asia/Singapore", "Asia/Srednekolymsk", "Asia/Taipei", "Asia/Tashkent", "Asia/Tbilisi", "Asia/Tehran", "Asia/Thimphu", "Asia/Tokyo", "Asia/Tomsk", "Asia/Ulaanbaatar", "Asia/Urumqi", "Asia/Ust-Nera", "Asia/Vientiane", "Asia/Vladivostok", "Asia/Yakutsk", "Asia/Yangon", "Asia/Yekaterinburg", "Asia/Yerevan", "Atlantic/Azores", "Atlantic/Bermuda", "Atlantic/Canary", "Atlantic/Cape_Verde", "Atlantic/Faroe", "Atlantic/Madeira", "Atlantic/Reykjavik", "Atlantic/South_Georgia", "Atlantic/St_Helena", "Atlantic/Stanley", "Australia/Adelaide", "Australia/Brisbane", "Australia/Broken_Hill", "Australia/Darwin", "Australia/Eucla", "Australia/Hobart", "Australia/Lindeman", "Australia/Lord_Howe", "Australia/Melbourne", "Australia/Perth", "Australia/Sydney", "Canada/Atlantic", "Canada/Central", "Canada/Eastern", "Canada/Mountain", "Canada/Newfoundland", "Canada/Pacific", "Europe/Amsterdam", "Europe/Andorra", "Europe/Astrakhan", "Europe/Athens", "Europe/Belgrade", "Europe/Berlin", "Europe/Bratislava", "Europe/Brussels", "Europe/Bucharest", "Europe/Budapest", "Europe/Busingen", "Europe/Chisinau", "Europe/Copenhagen", "Europe/Dublin", "Europe/Gibraltar", "Europe/Guernsey", "Europe/Helsinki", "Europe/Isle_of_Man", "Europe/Istanbul", "Europe/Jersey", "Europe/Kaliningrad", "Europe/Kirov", "Europe/Kyiv", "Europe/Lisbon", "Europe/Ljubljana", "Europe/London", "Europe/Luxembourg", "Europe/Madrid", "Europe/Malta", "Europe/Mariehamn", "Europe/Minsk", "Europe/Monaco", "Europe/Moscow", "Europe/Oslo", "Europe/Paris", "Europe/Podgorica", "Europe/Prague", "Europe/Riga", "Europe/Rome", "Europe/Samara", "Europe/San_Marino", "Europe/Sarajevo", "Europe/Saratov", "Europe/Simferopol", "Europe/Skopje", "Europe/Sofia", "Europe/Stockholm", "Europe/Tallinn", "Europe/Tirane", "Europe/Ulyanovsk", "Europe/Vaduz", "Europe/Vatican", "Europe/Vienna", "Europe/Vilnius", "Europe/Volgograd", "Europe/Warsaw", "Europe/Zagreb", "Europe/Zurich", "GMT", "Indian/Antananarivo", "Indian/Chagos", "Indian/Christmas", "Indian/Cocos", "Indian/Comoro", "Indian/Kerguelen", "Indian/Mahe", "Indian/Maldives", "Indian/Mauritius", "Indian/Mayotte", "Indian/Reunion", "Pacific/Apia", "Pacific/Auckland", "Pacific/Bougainville", "Pacific/Chatham", "Pacific/Chuuk", "Pacific/Easter", "Pacific/Efate", "Pacific/Fakaofo", "Pacific/Fiji", "Pacific/Funafuti", "Pacific/Galapagos", "Pacific/Gambier", "Pacific/Guadalcanal", "Pacific/Guam", "Pacific/Honolulu", "Pacific/Kanton", "Pacific/Kiritimati", "Pacific/Kosrae", "Pacific/Kwajalein", "Pacific/Majuro", "Pacific/Marquesas", "Pacific/Midway", "Pacific/Nauru", "Pacific/Niue", "Pacific/Norfolk", "Pacific/Noumea", "Pacific/Pago_Pago", "Pacific/Palau", "Pacific/Pitcairn", "Pacific/Pohnpei", "Pacific/Port_Moresby", "Pacific/Rarotonga", "Pacific/Saipan", "Pacific/Tahiti", "Pacific/Tarawa", "Pacific/Tongatapu", "Pacific/Wake", "Pacific/Wallis", "US/Alaska", "US/Arizona", "US/Central", "US/Eastern", "US/Hawaii", "US/Mountain", "US/Pacific", "UTC", "profile"]).optional(),
  delay_until_time: z.string().optional(),
  delay_until_weekdays: z.array(z.unknown()).optional()
})
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("trigger-split"),
  links: z.object({
  next_if_true: z.string(),
  next_if_false: z.string()
}).optional(),
  data: z.object({
  trigger_filter: z.object({
  condition_groups: z.unknown()
}),
  trigger_id: z.string(),
  trigger_type: z.enum(["date", "list", "low-inventory", "metric", "price-drop", "scheduled", "segment"]),
  trigger_subtype: z.enum(["custom-object", "legacy-custom-object", "profile-property", "profile-trait"]).optional()
}).optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("update-profile"),
  links: z.object({
  next: z.string()
}).optional(),
  data: z.object({
  profile_operations: z.array(z.unknown()),
  status: z.enum(["disabled", "draft", "live", "manual"]).optional()
}).optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("target-date"),
  links: z.object({
  next: z.string()
}).optional(),
  data: z.object({
  timezone: z.enum(["Africa/Abidjan", "Africa/Accra", "Africa/Addis_Ababa", "Africa/Algiers", "Africa/Asmara", "Africa/Bamako", "Africa/Bangui", "Africa/Banjul", "Africa/Bissau", "Africa/Blantyre", "Africa/Brazzaville", "Africa/Bujumbura", "Africa/Cairo", "Africa/Casablanca", "Africa/Ceuta", "Africa/Conakry", "Africa/Dakar", "Africa/Dar_es_Salaam", "Africa/Djibouti", "Africa/Douala", "Africa/El_Aaiun", "Africa/Freetown", "Africa/Gaborone", "Africa/Harare", "Africa/Johannesburg", "Africa/Juba", "Africa/Kampala", "Africa/Khartoum", "Africa/Kigali", "Africa/Kinshasa", "Africa/Lagos", "Africa/Libreville", "Africa/Lome", "Africa/Luanda", "Africa/Lubumbashi", "Africa/Lusaka", "Africa/Malabo", "Africa/Maputo", "Africa/Maseru", "Africa/Mbabane", "Africa/Mogadishu", "Africa/Monrovia", "Africa/Nairobi", "Africa/Ndjamena", "Africa/Niamey", "Africa/Nouakchott", "Africa/Ouagadougou", "Africa/Porto-Novo", "Africa/Sao_Tome", "Africa/Tripoli", "Africa/Tunis", "Africa/Windhoek", "America/Adak", "America/Anchorage", "America/Anguilla", "America/Antigua", "America/Araguaina", "America/Argentina/Buenos_Aires", "America/Argentina/Catamarca", "America/Argentina/Cordoba", "America/Argentina/Jujuy", "America/Argentina/La_Rioja", "America/Argentina/Mendoza", "America/Argentina/Rio_Gallegos", "America/Argentina/Salta", "America/Argentina/San_Juan", "America/Argentina/San_Luis", "America/Argentina/Tucuman", "America/Argentina/Ushuaia", "America/Aruba", "America/Asuncion", "America/Atikokan", "America/Bahia", "America/Bahia_Banderas", "America/Barbados", "America/Belem", "America/Belize", "America/Blanc-Sablon", "America/Boa_Vista", "America/Bogota", "America/Boise", "America/Cambridge_Bay", "America/Campo_Grande", "America/Cancun", "America/Caracas", "America/Cayenne", "America/Cayman", "America/Chicago", "America/Chihuahua", "America/Ciudad_Juarez", "America/Costa_Rica", "America/Creston", "America/Cuiaba", "America/Curacao", "America/Danmarkshavn", "America/Dawson", "America/Dawson_Creek", "America/Denver", "America/Detroit", "America/Dominica", "America/Edmonton", "America/Eirunepe", "America/El_Salvador", "America/Fort_Nelson", "America/Fortaleza", "America/Glace_Bay", "America/Goose_Bay", "America/Grand_Turk", "America/Grenada", "America/Guadeloupe", "America/Guatemala", "America/Guayaquil", "America/Guyana", "America/Halifax", "America/Havana", "America/Hermosillo", "America/Indiana/Indianapolis", "America/Indiana/Knox", "America/Indiana/Marengo", "America/Indiana/Petersburg", "America/Indiana/Tell_City", "America/Indiana/Vevay", "America/Indiana/Vincennes", "America/Indiana/Winamac", "America/Inuvik", "America/Iqaluit", "America/Jamaica", "America/Juneau", "America/Kentucky/Louisville", "America/Kentucky/Monticello", "America/Kralendijk", "America/La_Paz", "America/Lima", "America/Los_Angeles", "America/Lower_Princes", "America/Maceio", "America/Managua", "America/Manaus", "America/Marigot", "America/Martinique", "America/Matamoros", "America/Mazatlan", "America/Menominee", "America/Merida", "America/Metlakatla", "America/Mexico_City", "America/Miquelon", "America/Moncton", "America/Monterrey", "America/Montevideo", "America/Montserrat", "America/Nassau", "America/New_York", "America/Nome", "America/Noronha", "America/North_Dakota/Beulah", "America/North_Dakota/Center", "America/North_Dakota/New_Salem", "America/Nuuk", "America/Ojinaga", "America/Panama", "America/Paramaribo", "America/Phoenix", "America/Port-au-Prince", "America/Port_of_Spain", "America/Porto_Velho", "America/Puerto_Rico", "America/Punta_Arenas", "America/Rankin_Inlet", "America/Recife", "America/Regina", "America/Resolute", "America/Rio_Branco", "America/Santarem", "America/Santiago", "America/Santo_Domingo", "America/Sao_Paulo", "America/Scoresbysund", "America/Sitka", "America/St_Barthelemy", "America/St_Johns", "America/St_Kitts", "America/St_Lucia", "America/St_Thomas", "America/St_Vincent", "America/Swift_Current", "America/Tegucigalpa", "America/Thule", "America/Tijuana", "America/Toronto", "America/Tortola", "America/Vancouver", "America/Whitehorse", "America/Winnipeg", "America/Yakutat", "Antarctica/Casey", "Antarctica/Davis", "Antarctica/DumontDUrville", "Antarctica/Macquarie", "Antarctica/Mawson", "Antarctica/McMurdo", "Antarctica/Palmer", "Antarctica/Rothera", "Antarctica/Syowa", "Antarctica/Troll", "Antarctica/Vostok", "Arctic/Longyearbyen", "Asia/Aden", "Asia/Almaty", "Asia/Amman", "Asia/Anadyr", "Asia/Aqtau", "Asia/Aqtobe", "Asia/Ashgabat", "Asia/Atyrau", "Asia/Baghdad", "Asia/Bahrain", "Asia/Baku", "Asia/Bangkok", "Asia/Barnaul", "Asia/Beirut", "Asia/Bishkek", "Asia/Brunei", "Asia/Chita", "Asia/Choibalsan", "Asia/Colombo", "Asia/Damascus", "Asia/Dhaka", "Asia/Dili", "Asia/Dubai", "Asia/Dushanbe", "Asia/Famagusta", "Asia/Gaza", "Asia/Hebron", "Asia/Ho_Chi_Minh", "Asia/Hong_Kong", "Asia/Hovd", "Asia/Irkutsk", "Asia/Jakarta", "Asia/Jayapura", "Asia/Jerusalem", "Asia/Kabul", "Asia/Kamchatka", "Asia/Karachi", "Asia/Kathmandu", "Asia/Khandyga", "Asia/Kolkata", "Asia/Krasnoyarsk", "Asia/Kuala_Lumpur", "Asia/Kuching", "Asia/Kuwait", "Asia/Macau", "Asia/Magadan", "Asia/Makassar", "Asia/Manila", "Asia/Muscat", "Asia/Nicosia", "Asia/Novokuznetsk", "Asia/Novosibirsk", "Asia/Omsk", "Asia/Oral", "Asia/Phnom_Penh", "Asia/Pontianak", "Asia/Pyongyang", "Asia/Qatar", "Asia/Qostanay", "Asia/Qyzylorda", "Asia/Riyadh", "Asia/Sakhalin", "Asia/Samarkand", "Asia/Seoul", "Asia/Shanghai", "Asia/Singapore", "Asia/Srednekolymsk", "Asia/Taipei", "Asia/Tashkent", "Asia/Tbilisi", "Asia/Tehran", "Asia/Thimphu", "Asia/Tokyo", "Asia/Tomsk", "Asia/Ulaanbaatar", "Asia/Urumqi", "Asia/Ust-Nera", "Asia/Vientiane", "Asia/Vladivostok", "Asia/Yakutsk", "Asia/Yangon", "Asia/Yekaterinburg", "Asia/Yerevan", "Atlantic/Azores", "Atlantic/Bermuda", "Atlantic/Canary", "Atlantic/Cape_Verde", "Atlantic/Faroe", "Atlantic/Madeira", "Atlantic/Reykjavik", "Atlantic/South_Georgia", "Atlantic/St_Helena", "Atlantic/Stanley", "Australia/Adelaide", "Australia/Brisbane", "Australia/Broken_Hill", "Australia/Darwin", "Australia/Eucla", "Australia/Hobart", "Australia/Lindeman", "Australia/Lord_Howe", "Australia/Melbourne", "Australia/Perth", "Australia/Sydney", "Canada/Atlantic", "Canada/Central", "Canada/Eastern", "Canada/Mountain", "Canada/Newfoundland", "Canada/Pacific", "Europe/Amsterdam", "Europe/Andorra", "Europe/Astrakhan", "Europe/Athens", "Europe/Belgrade", "Europe/Berlin", "Europe/Bratislava", "Europe/Brussels", "Europe/Bucharest", "Europe/Budapest", "Europe/Busingen", "Europe/Chisinau", "Europe/Copenhagen", "Europe/Dublin", "Europe/Gibraltar", "Europe/Guernsey", "Europe/Helsinki", "Europe/Isle_of_Man", "Europe/Istanbul", "Europe/Jersey", "Europe/Kaliningrad", "Europe/Kirov", "Europe/Kyiv", "Europe/Lisbon", "Europe/Ljubljana", "Europe/London", "Europe/Luxembourg", "Europe/Madrid", "Europe/Malta", "Europe/Mariehamn", "Europe/Minsk", "Europe/Monaco", "Europe/Moscow", "Europe/Oslo", "Europe/Paris", "Europe/Podgorica", "Europe/Prague", "Europe/Riga", "Europe/Rome", "Europe/Samara", "Europe/San_Marino", "Europe/Sarajevo", "Europe/Saratov", "Europe/Simferopol", "Europe/Skopje", "Europe/Sofia", "Europe/Stockholm", "Europe/Tallinn", "Europe/Tirane", "Europe/Ulyanovsk", "Europe/Vaduz", "Europe/Vatican", "Europe/Vienna", "Europe/Vilnius", "Europe/Volgograd", "Europe/Warsaw", "Europe/Zagreb", "Europe/Zurich", "GMT", "Indian/Antananarivo", "Indian/Chagos", "Indian/Christmas", "Indian/Cocos", "Indian/Comoro", "Indian/Kerguelen", "Indian/Mahe", "Indian/Maldives", "Indian/Mauritius", "Indian/Mayotte", "Indian/Reunion", "Pacific/Apia", "Pacific/Auckland", "Pacific/Bougainville", "Pacific/Chatham", "Pacific/Chuuk", "Pacific/Easter", "Pacific/Efate", "Pacific/Fakaofo", "Pacific/Fiji", "Pacific/Funafuti", "Pacific/Galapagos", "Pacific/Gambier", "Pacific/Guadalcanal", "Pacific/Guam", "Pacific/Honolulu", "Pacific/Kanton", "Pacific/Kiritimati", "Pacific/Kosrae", "Pacific/Kwajalein", "Pacific/Majuro", "Pacific/Marquesas", "Pacific/Midway", "Pacific/Nauru", "Pacific/Niue", "Pacific/Norfolk", "Pacific/Noumea", "Pacific/Pago_Pago", "Pacific/Palau", "Pacific/Pitcairn", "Pacific/Pohnpei", "Pacific/Port_Moresby", "Pacific/Rarotonga", "Pacific/Saipan", "Pacific/Tahiti", "Pacific/Tarawa", "Pacific/Tongatapu", "Pacific/Wake", "Pacific/Wallis", "US/Alaska", "US/Arizona", "US/Central", "US/Eastern", "US/Hawaii", "US/Mountain", "US/Pacific", "UTC", "profile"]).optional(),
  target_time: z.string().optional(),
  target_days: z.array(z.unknown()).optional()
})
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("countdown-delay"),
  links: z.object({
  next: z.string()
}).optional(),
  data: z.object({
  unit: z.enum(["days", "months", "weeks"]).optional(),
  value: z.number().optional(),
  timezone: z.enum(["Africa/Abidjan", "Africa/Accra", "Africa/Addis_Ababa", "Africa/Algiers", "Africa/Asmara", "Africa/Bamako", "Africa/Bangui", "Africa/Banjul", "Africa/Bissau", "Africa/Blantyre", "Africa/Brazzaville", "Africa/Bujumbura", "Africa/Cairo", "Africa/Casablanca", "Africa/Ceuta", "Africa/Conakry", "Africa/Dakar", "Africa/Dar_es_Salaam", "Africa/Djibouti", "Africa/Douala", "Africa/El_Aaiun", "Africa/Freetown", "Africa/Gaborone", "Africa/Harare", "Africa/Johannesburg", "Africa/Juba", "Africa/Kampala", "Africa/Khartoum", "Africa/Kigali", "Africa/Kinshasa", "Africa/Lagos", "Africa/Libreville", "Africa/Lome", "Africa/Luanda", "Africa/Lubumbashi", "Africa/Lusaka", "Africa/Malabo", "Africa/Maputo", "Africa/Maseru", "Africa/Mbabane", "Africa/Mogadishu", "Africa/Monrovia", "Africa/Nairobi", "Africa/Ndjamena", "Africa/Niamey", "Africa/Nouakchott", "Africa/Ouagadougou", "Africa/Porto-Novo", "Africa/Sao_Tome", "Africa/Tripoli", "Africa/Tunis", "Africa/Windhoek", "America/Adak", "America/Anchorage", "America/Anguilla", "America/Antigua", "America/Araguaina", "America/Argentina/Buenos_Aires", "America/Argentina/Catamarca", "America/Argentina/Cordoba", "America/Argentina/Jujuy", "America/Argentina/La_Rioja", "America/Argentina/Mendoza", "America/Argentina/Rio_Gallegos", "America/Argentina/Salta", "America/Argentina/San_Juan", "America/Argentina/San_Luis", "America/Argentina/Tucuman", "America/Argentina/Ushuaia", "America/Aruba", "America/Asuncion", "America/Atikokan", "America/Bahia", "America/Bahia_Banderas", "America/Barbados", "America/Belem", "America/Belize", "America/Blanc-Sablon", "America/Boa_Vista", "America/Bogota", "America/Boise", "America/Cambridge_Bay", "America/Campo_Grande", "America/Cancun", "America/Caracas", "America/Cayenne", "America/Cayman", "America/Chicago", "America/Chihuahua", "America/Ciudad_Juarez", "America/Costa_Rica", "America/Creston", "America/Cuiaba", "America/Curacao", "America/Danmarkshavn", "America/Dawson", "America/Dawson_Creek", "America/Denver", "America/Detroit", "America/Dominica", "America/Edmonton", "America/Eirunepe", "America/El_Salvador", "America/Fort_Nelson", "America/Fortaleza", "America/Glace_Bay", "America/Goose_Bay", "America/Grand_Turk", "America/Grenada", "America/Guadeloupe", "America/Guatemala", "America/Guayaquil", "America/Guyana", "America/Halifax", "America/Havana", "America/Hermosillo", "America/Indiana/Indianapolis", "America/Indiana/Knox", "America/Indiana/Marengo", "America/Indiana/Petersburg", "America/Indiana/Tell_City", "America/Indiana/Vevay", "America/Indiana/Vincennes", "America/Indiana/Winamac", "America/Inuvik", "America/Iqaluit", "America/Jamaica", "America/Juneau", "America/Kentucky/Louisville", "America/Kentucky/Monticello", "America/Kralendijk", "America/La_Paz", "America/Lima", "America/Los_Angeles", "America/Lower_Princes", "America/Maceio", "America/Managua", "America/Manaus", "America/Marigot", "America/Martinique", "America/Matamoros", "America/Mazatlan", "America/Menominee", "America/Merida", "America/Metlakatla", "America/Mexico_City", "America/Miquelon", "America/Moncton", "America/Monterrey", "America/Montevideo", "America/Montserrat", "America/Nassau", "America/New_York", "America/Nome", "America/Noronha", "America/North_Dakota/Beulah", "America/North_Dakota/Center", "America/North_Dakota/New_Salem", "America/Nuuk", "America/Ojinaga", "America/Panama", "America/Paramaribo", "America/Phoenix", "America/Port-au-Prince", "America/Port_of_Spain", "America/Porto_Velho", "America/Puerto_Rico", "America/Punta_Arenas", "America/Rankin_Inlet", "America/Recife", "America/Regina", "America/Resolute", "America/Rio_Branco", "America/Santarem", "America/Santiago", "America/Santo_Domingo", "America/Sao_Paulo", "America/Scoresbysund", "America/Sitka", "America/St_Barthelemy", "America/St_Johns", "America/St_Kitts", "America/St_Lucia", "America/St_Thomas", "America/St_Vincent", "America/Swift_Current", "America/Tegucigalpa", "America/Thule", "America/Tijuana", "America/Toronto", "America/Tortola", "America/Vancouver", "America/Whitehorse", "America/Winnipeg", "America/Yakutat", "Antarctica/Casey", "Antarctica/Davis", "Antarctica/DumontDUrville", "Antarctica/Macquarie", "Antarctica/Mawson", "Antarctica/McMurdo", "Antarctica/Palmer", "Antarctica/Rothera", "Antarctica/Syowa", "Antarctica/Troll", "Antarctica/Vostok", "Arctic/Longyearbyen", "Asia/Aden", "Asia/Almaty", "Asia/Amman", "Asia/Anadyr", "Asia/Aqtau", "Asia/Aqtobe", "Asia/Ashgabat", "Asia/Atyrau", "Asia/Baghdad", "Asia/Bahrain", "Asia/Baku", "Asia/Bangkok", "Asia/Barnaul", "Asia/Beirut", "Asia/Bishkek", "Asia/Brunei", "Asia/Chita", "Asia/Choibalsan", "Asia/Colombo", "Asia/Damascus", "Asia/Dhaka", "Asia/Dili", "Asia/Dubai", "Asia/Dushanbe", "Asia/Famagusta", "Asia/Gaza", "Asia/Hebron", "Asia/Ho_Chi_Minh", "Asia/Hong_Kong", "Asia/Hovd", "Asia/Irkutsk", "Asia/Jakarta", "Asia/Jayapura", "Asia/Jerusalem", "Asia/Kabul", "Asia/Kamchatka", "Asia/Karachi", "Asia/Kathmandu", "Asia/Khandyga", "Asia/Kolkata", "Asia/Krasnoyarsk", "Asia/Kuala_Lumpur", "Asia/Kuching", "Asia/Kuwait", "Asia/Macau", "Asia/Magadan", "Asia/Makassar", "Asia/Manila", "Asia/Muscat", "Asia/Nicosia", "Asia/Novokuznetsk", "Asia/Novosibirsk", "Asia/Omsk", "Asia/Oral", "Asia/Phnom_Penh", "Asia/Pontianak", "Asia/Pyongyang", "Asia/Qatar", "Asia/Qostanay", "Asia/Qyzylorda", "Asia/Riyadh", "Asia/Sakhalin", "Asia/Samarkand", "Asia/Seoul", "Asia/Shanghai", "Asia/Singapore", "Asia/Srednekolymsk", "Asia/Taipei", "Asia/Tashkent", "Asia/Tbilisi", "Asia/Tehran", "Asia/Thimphu", "Asia/Tokyo", "Asia/Tomsk", "Asia/Ulaanbaatar", "Asia/Urumqi", "Asia/Ust-Nera", "Asia/Vientiane", "Asia/Vladivostok", "Asia/Yakutsk", "Asia/Yangon", "Asia/Yekaterinburg", "Asia/Yerevan", "Atlantic/Azores", "Atlantic/Bermuda", "Atlantic/Canary", "Atlantic/Cape_Verde", "Atlantic/Faroe", "Atlantic/Madeira", "Atlantic/Reykjavik", "Atlantic/South_Georgia", "Atlantic/St_Helena", "Atlantic/Stanley", "Australia/Adelaide", "Australia/Brisbane", "Australia/Broken_Hill", "Australia/Darwin", "Australia/Eucla", "Australia/Hobart", "Australia/Lindeman", "Australia/Lord_Howe", "Australia/Melbourne", "Australia/Perth", "Australia/Sydney", "Canada/Atlantic", "Canada/Central", "Canada/Eastern", "Canada/Mountain", "Canada/Newfoundland", "Canada/Pacific", "Europe/Amsterdam", "Europe/Andorra", "Europe/Astrakhan", "Europe/Athens", "Europe/Belgrade", "Europe/Berlin", "Europe/Bratislava", "Europe/Brussels", "Europe/Bucharest", "Europe/Budapest", "Europe/Busingen", "Europe/Chisinau", "Europe/Copenhagen", "Europe/Dublin", "Europe/Gibraltar", "Europe/Guernsey", "Europe/Helsinki", "Europe/Isle_of_Man", "Europe/Istanbul", "Europe/Jersey", "Europe/Kaliningrad", "Europe/Kirov", "Europe/Kyiv", "Europe/Lisbon", "Europe/Ljubljana", "Europe/London", "Europe/Luxembourg", "Europe/Madrid", "Europe/Malta", "Europe/Mariehamn", "Europe/Minsk", "Europe/Monaco", "Europe/Moscow", "Europe/Oslo", "Europe/Paris", "Europe/Podgorica", "Europe/Prague", "Europe/Riga", "Europe/Rome", "Europe/Samara", "Europe/San_Marino", "Europe/Sarajevo", "Europe/Saratov", "Europe/Simferopol", "Europe/Skopje", "Europe/Sofia", "Europe/Stockholm", "Europe/Tallinn", "Europe/Tirane", "Europe/Ulyanovsk", "Europe/Vaduz", "Europe/Vatican", "Europe/Vienna", "Europe/Vilnius", "Europe/Volgograd", "Europe/Warsaw", "Europe/Zagreb", "Europe/Zurich", "GMT", "Indian/Antananarivo", "Indian/Chagos", "Indian/Christmas", "Indian/Cocos", "Indian/Comoro", "Indian/Kerguelen", "Indian/Mahe", "Indian/Maldives", "Indian/Mauritius", "Indian/Mayotte", "Indian/Reunion", "Pacific/Apia", "Pacific/Auckland", "Pacific/Bougainville", "Pacific/Chatham", "Pacific/Chuuk", "Pacific/Easter", "Pacific/Efate", "Pacific/Fakaofo", "Pacific/Fiji", "Pacific/Funafuti", "Pacific/Galapagos", "Pacific/Gambier", "Pacific/Guadalcanal", "Pacific/Guam", "Pacific/Honolulu", "Pacific/Kanton", "Pacific/Kiritimati", "Pacific/Kosrae", "Pacific/Kwajalein", "Pacific/Majuro", "Pacific/Marquesas", "Pacific/Midway", "Pacific/Nauru", "Pacific/Niue", "Pacific/Norfolk", "Pacific/Noumea", "Pacific/Pago_Pago", "Pacific/Palau", "Pacific/Pitcairn", "Pacific/Pohnpei", "Pacific/Port_Moresby", "Pacific/Rarotonga", "Pacific/Saipan", "Pacific/Tahiti", "Pacific/Tarawa", "Pacific/Tongatapu", "Pacific/Wake", "Pacific/Wallis", "US/Alaska", "US/Arizona", "US/Central", "US/Eastern", "US/Hawaii", "US/Mountain", "US/Pacific", "UTC", "profile"]).optional(),
  delay_until_time: z.string().optional(),
  delay_until_weekdays: z.array(z.unknown()).optional()
})
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("ab-test"),
  links: z.object({
  next: z.string()
}).optional(),
  data: z.object({
  status: z.enum(["disabled", "draft", "live", "manual"]).optional(),
  experiment_status: z.enum(["completed", "draft", "live"]).optional(),
  main_action: z.union([z.unknown(), z.unknown()]),
  current_experiment: z.object({
  id: z.unknown().optional(),
  name: z.unknown().optional(),
  variations: z.unknown(),
  allocations: z.unknown().optional(),
  started: z.unknown().optional(),
  winner_metric: z.unknown().optional(),
  automatic_winner_selection_settings: z.unknown().optional()
}).optional()
})
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("internal-service"),
  links: z.object({
  next: z.string()
}).optional(),
  data: z.object({
  service_configuration: z.union([z.unknown(), z.unknown(), z.unknown(), z.unknown()]).optional(),
  status: z.enum(["disabled", "draft", "live", "manual"]).optional()
}).optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("code"),
  links: z.object({
  next: z.string()
}).optional(),
  data: z.unknown().optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  type: z.literal("multi-branch-split"),
  links: z.unknown().optional(),
  data: z.object({
  branches: z.array(z.unknown())
}).optional()
}), z.object({
  id: z.string().optional(),
  temporary_id: z.string().optional(),
  data: z.object({
  name: z.string(),
  on_execution: z.union([z.literal(false), z.literal(true)]),
  list_id: z.string(),
  status: z.enum(["disabled", "draft", "live", "manual"]).optional()
}),
  type: z.literal("list-update"),
  links: z.object({
  next: z.string()
}).optional()
})])
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "get_flow_message",
    description: "[GET] Get Flow Message",
    method: "GET",
    pathTemplate: "/api/flow-messages/{id}",
    inputSchema: z.object({
    "id": z.string(),
    "fields[flow-action]": z.array(z.enum(["created", "updated", "definition", "definition.id", "definition.temporary_id", "definition.type", "definition.links", "definition.links.next_if_true", "definition.links.next_if_false", "definition.data", "definition.data.action_output_filter", "definition.data.action_output_filter.condition_groups", "definition.links.next", "definition.data.profile_filter", "definition.data.profile_filter.condition_groups", "definition.data.message", "definition.data.message.from_email", "definition.data.message.from_label", "definition.data.message.reply_to_email", "definition.data.message.cc_email", "definition.data.message.bcc_email", "definition.data.message.subject_line", "definition.data.message.preview_text", "definition.data.message.template_id", "definition.data.message.smart_sending_enabled", "definition.data.message.transactional", "definition.data.message.add_tracking_params", "definition.data.message.custom_tracking_params", "definition.data.message.additional_filters", "definition.data.message.additional_filters.condition_groups", "definition.data.message.name", "definition.data.message.id", "definition.data.status", "definition.data.message.title", "definition.data.message.body", "definition.data.message.sound", "definition.data.message.badge", "definition.data.message.badge_options", "definition.data.message.badge_options.badge_config", "definition.data.message.badge_options.value", "definition.data.message.badge_options.set_from_property", "definition.data.message.image_id", "definition.data.message.dynamic_image", "definition.data.message.video_asset_id", "definition.data.message.on_open", "definition.data.message.ios_link", "definition.data.message.android_link", "definition.data.message.push_type", "definition.data.message.kv_pairs", "definition.data.message.conversion_metric_id", "definition.data.message.shorten_links", "definition.data.message.include_contact_card", "definition.data.message.add_org_prefix", "definition.data.message.add_info_link", "definition.data.message.add_opt_out_language", "definition.data.message.sms_quiet_hours_enabled", "definition.data.message.url", "definition.data.message.headers", "definition.data.message.to_emails", "definition.data.message.vendor_id", "definition.data.unit", "definition.data.value", "definition.data.secondary_value", "definition.data.timezone", "definition.data.delay_until_time", "definition.data.delay_until_weekdays", "definition.data.trigger_filter", "definition.data.trigger_filter.condition_groups", "definition.data.trigger_id", "definition.data.trigger_type", "definition.data.trigger_subtype", "definition.data.profile_operations", "definition.data.target_time", "definition.data.target_days", "definition.data.experiment_status", "definition.data.main_action", "definition.data.main_action.id", "definition.data.main_action.temporary_id", "definition.data.main_action.type", "definition.data.main_action.links", "definition.data.main_action.links.next", "definition.data.main_action.data", "definition.data.main_action.data.message", "definition.data.main_action.data.message.from_email", "definition.data.main_action.data.message.from_label", "definition.data.main_action.data.message.reply_to_email", "definition.data.main_action.data.message.cc_email", "definition.data.main_action.data.message.bcc_email", "definition.data.main_action.data.message.subject_line", "definition.data.main_action.data.message.preview_text", "definition.data.main_action.data.message.template_id", "definition.data.main_action.data.message.smart_sending_enabled", "definition.data.main_action.data.message.transactional", "definition.data.main_action.data.message.add_tracking_params", "definition.data.main_action.data.message.custom_tracking_params", "definition.data.main_action.data.message.additional_filters", "definition.data.main_action.data.message.additional_filters.condition_groups", "definition.data.main_action.data.message.name", "definition.data.main_action.data.message.id", "definition.data.main_action.data.status", "definition.data.main_action.data.message.body", "definition.data.main_action.data.message.image_id", "definition.data.main_action.data.message.dynamic_image", "definition.data.main_action.data.message.shorten_links", "definition.data.main_action.data.message.include_contact_card", "definition.data.main_action.data.message.add_org_prefix", "definition.data.main_action.data.message.add_info_link", "definition.data.main_action.data.message.add_opt_out_language", "definition.data.main_action.data.message.sms_quiet_hours_enabled", "definition.data.current_experiment", "definition.data.current_experiment.id", "definition.data.current_experiment.name", "definition.data.current_experiment.variations", "definition.data.current_experiment.allocations", "definition.data.current_experiment.started", "definition.data.current_experiment.winner_metric", "definition.data.current_experiment.automatic_winner_selection_settings", "definition.data.current_experiment.automatic_winner_selection_settings.enabled", "definition.data.current_experiment.automatic_winner_selection_settings.automatic_end_date", "definition.data.current_experiment.automatic_winner_selection_settings.automatic_end_statistical_certainty", "definition.data.service_configuration", "definition.data.service_configuration.service_method_type", "definition.data.service_configuration.report_id", "definition.data.service_configuration.event_key", "definition.data.service_configuration.event_payload", "definition.data.service_configuration.tracking_company_id", "definition.data.branches", "definition.data.name", "definition.data.on_execution", "definition.data.list_id"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[flow-message]": z.array(z.enum(["channel", "created", "updated", "definition", "definition.from_email", "definition.from_label", "definition.reply_to_email", "definition.cc_email", "definition.bcc_email", "definition.subject_line", "definition.preview_text", "definition.template_id", "definition.smart_sending_enabled", "definition.transactional", "definition.add_tracking_params", "definition.custom_tracking_params", "definition.additional_filters", "definition.additional_filters.condition_groups", "definition.name", "definition.id", "definition.to_emails", "definition.title", "definition.body", "definition.sound", "definition.badge", "definition.badge_options", "definition.badge_options.badge_config", "definition.badge_options.value", "definition.badge_options.set_from_property", "definition.image_id", "definition.dynamic_image", "definition.video_asset_id", "definition.on_open", "definition.ios_link", "definition.android_link", "definition.push_type", "definition.kv_pairs", "definition.conversion_metric_id", "definition.shorten_links", "definition.include_contact_card", "definition.add_org_prefix", "definition.add_info_link", "definition.add_opt_out_language", "definition.sms_quiet_hours_enabled", "definition.url", "definition.headers", "definition.vendor_id"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[template]": z.array(z.enum(["name", "editor_type", "html", "text", "amp", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.enum(["flow-action", "template"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[flow-action]","in":"query","required":false},{"name":"fields[flow-message]","in":"query","required":false},{"name":"fields[template]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_actions_for_flow",
    description: "[GET] Get Actions for Flow",
    method: "GET",
    pathTemplate: "/api/flows/{id}/flow-actions",
    inputSchema: z.object({
    "id": z.string(),
    "fields[flow-action]": z.array(z.enum(["created", "updated", "definition", "definition.id", "definition.temporary_id", "definition.type", "definition.links", "definition.links.next_if_true", "definition.links.next_if_false", "definition.data", "definition.data.action_output_filter", "definition.data.action_output_filter.condition_groups", "definition.links.next", "definition.data.profile_filter", "definition.data.profile_filter.condition_groups", "definition.data.message", "definition.data.message.from_email", "definition.data.message.from_label", "definition.data.message.reply_to_email", "definition.data.message.cc_email", "definition.data.message.bcc_email", "definition.data.message.subject_line", "definition.data.message.preview_text", "definition.data.message.template_id", "definition.data.message.smart_sending_enabled", "definition.data.message.transactional", "definition.data.message.add_tracking_params", "definition.data.message.custom_tracking_params", "definition.data.message.additional_filters", "definition.data.message.additional_filters.condition_groups", "definition.data.message.name", "definition.data.message.id", "definition.data.status", "definition.data.message.title", "definition.data.message.body", "definition.data.message.sound", "definition.data.message.badge", "definition.data.message.badge_options", "definition.data.message.badge_options.badge_config", "definition.data.message.badge_options.value", "definition.data.message.badge_options.set_from_property", "definition.data.message.image_id", "definition.data.message.dynamic_image", "definition.data.message.video_asset_id", "definition.data.message.on_open", "definition.data.message.ios_link", "definition.data.message.android_link", "definition.data.message.push_type", "definition.data.message.kv_pairs", "definition.data.message.conversion_metric_id", "definition.data.message.shorten_links", "definition.data.message.include_contact_card", "definition.data.message.add_org_prefix", "definition.data.message.add_info_link", "definition.data.message.add_opt_out_language", "definition.data.message.sms_quiet_hours_enabled", "definition.data.message.url", "definition.data.message.headers", "definition.data.message.to_emails", "definition.data.message.vendor_id", "definition.data.unit", "definition.data.value", "definition.data.secondary_value", "definition.data.timezone", "definition.data.delay_until_time", "definition.data.delay_until_weekdays", "definition.data.trigger_filter", "definition.data.trigger_filter.condition_groups", "definition.data.trigger_id", "definition.data.trigger_type", "definition.data.trigger_subtype", "definition.data.profile_operations", "definition.data.target_time", "definition.data.target_days", "definition.data.experiment_status", "definition.data.main_action", "definition.data.main_action.id", "definition.data.main_action.temporary_id", "definition.data.main_action.type", "definition.data.main_action.links", "definition.data.main_action.links.next", "definition.data.main_action.data", "definition.data.main_action.data.message", "definition.data.main_action.data.message.from_email", "definition.data.main_action.data.message.from_label", "definition.data.main_action.data.message.reply_to_email", "definition.data.main_action.data.message.cc_email", "definition.data.main_action.data.message.bcc_email", "definition.data.main_action.data.message.subject_line", "definition.data.main_action.data.message.preview_text", "definition.data.main_action.data.message.template_id", "definition.data.main_action.data.message.smart_sending_enabled", "definition.data.main_action.data.message.transactional", "definition.data.main_action.data.message.add_tracking_params", "definition.data.main_action.data.message.custom_tracking_params", "definition.data.main_action.data.message.additional_filters", "definition.data.main_action.data.message.additional_filters.condition_groups", "definition.data.main_action.data.message.name", "definition.data.main_action.data.message.id", "definition.data.main_action.data.status", "definition.data.main_action.data.message.body", "definition.data.main_action.data.message.image_id", "definition.data.main_action.data.message.dynamic_image", "definition.data.main_action.data.message.shorten_links", "definition.data.main_action.data.message.include_contact_card", "definition.data.main_action.data.message.add_org_prefix", "definition.data.main_action.data.message.add_info_link", "definition.data.main_action.data.message.add_opt_out_language", "definition.data.main_action.data.message.sms_quiet_hours_enabled", "definition.data.current_experiment", "definition.data.current_experiment.id", "definition.data.current_experiment.name", "definition.data.current_experiment.variations", "definition.data.current_experiment.allocations", "definition.data.current_experiment.started", "definition.data.current_experiment.winner_metric", "definition.data.current_experiment.automatic_winner_selection_settings", "definition.data.current_experiment.automatic_winner_selection_settings.enabled", "definition.data.current_experiment.automatic_winner_selection_settings.automatic_end_date", "definition.data.current_experiment.automatic_winner_selection_settings.automatic_end_statistical_certainty", "definition.data.service_configuration", "definition.data.service_configuration.service_method_type", "definition.data.service_configuration.report_id", "definition.data.service_configuration.event_key", "definition.data.service_configuration.event_payload", "definition.data.service_configuration.tracking_company_id", "definition.data.branches", "definition.data.name", "definition.data.on_execution", "definition.data.list_id"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`id`: `any`<br>`action_type`: `any`, `equals`<br>`s").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 50. Min: 1. Max: 50.").optional(),
    "sort": z.enum(["action_type", "-action_type", "created", "-created", "id", "-id", "status", "-status", "updated", "-updated"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[flow-action]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_action_ids_for_flow",
    description: "[GET] Get Action IDs for Flow",
    method: "GET",
    pathTemplate: "/api/flows/{id}/relationships/flow-actions",
    inputSchema: z.object({
    "id": z.string(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`id`: `any`<br>`action_type`: `any`, `equals`<br>`s").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 50. Min: 1. Max: 50.").optional(),
    "sort": z.enum(["action_type", "-action_type", "created", "-created", "id", "-id", "status", "-status", "updated", "-updated"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_tags_for_flow",
    description: "[GET] Get Tags for Flow",
    method: "GET",
    pathTemplate: "/api/flows/{id}/tags",
    inputSchema: z.object({
    "id": z.string(),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[tag]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_tag_ids_for_flow",
    description: "[GET] Get Tag IDs for Flow",
    method: "GET",
    pathTemplate: "/api/flows/{id}/relationships/tags",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_flow_for_flow_action",
    description: "[GET] Get Flow for Flow Action",
    method: "GET",
    pathTemplate: "/api/flow-actions/{id}/flow",
    inputSchema: z.object({
    "id": z.string(),
    "fields[flow]": z.array(z.enum(["name", "status", "archived", "created", "updated", "trigger_type"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[flow]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_flow_id_for_flow_action",
    description: "[GET] Get Flow ID for Flow Action",
    method: "GET",
    pathTemplate: "/api/flow-actions/{id}/relationships/flow",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_flow_action_messages",
    description: "[GET] Get Messages For Flow Action",
    method: "GET",
    pathTemplate: "/api/flow-actions/{id}/flow-messages",
    inputSchema: z.object({
    "id": z.string(),
    "fields[flow-message]": z.array(z.enum(["channel", "created", "updated", "definition", "definition.from_email", "definition.from_label", "definition.reply_to_email", "definition.cc_email", "definition.bcc_email", "definition.subject_line", "definition.preview_text", "definition.template_id", "definition.smart_sending_enabled", "definition.transactional", "definition.add_tracking_params", "definition.custom_tracking_params", "definition.additional_filters", "definition.additional_filters.condition_groups", "definition.name", "definition.id", "definition.to_emails", "definition.title", "definition.body", "definition.sound", "definition.badge", "definition.badge_options", "definition.badge_options.badge_config", "definition.badge_options.value", "definition.badge_options.set_from_property", "definition.image_id", "definition.dynamic_image", "definition.video_asset_id", "definition.on_open", "definition.ios_link", "definition.android_link", "definition.push_type", "definition.kv_pairs", "definition.conversion_metric_id", "definition.shorten_links", "definition.include_contact_card", "definition.add_org_prefix", "definition.add_info_link", "definition.add_opt_out_language", "definition.sms_quiet_hours_enabled", "definition.url", "definition.headers", "definition.vendor_id"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`id`: `any`<br>`name`: `contains`, `ends-with`, `eq").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 50. Min: 1. Max: 50.").optional(),
    "sort": z.enum(["created", "-created", "id", "-id", "name", "-name", "updated", "-updated"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[flow-message]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_message_ids_for_flow_action",
    description: "[GET] Get Message IDs for Flow Action",
    method: "GET",
    pathTemplate: "/api/flow-actions/{id}/relationships/flow-messages",
    inputSchema: z.object({
    "id": z.string(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`name`: `contains`, `ends-with`, `equals`, `starts-").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 50. Min: 1. Max: 50.").optional(),
    "sort": z.enum(["created", "-created", "id", "-id", "name", "-name", "updated", "-updated"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_action_for_flow_message",
    description: "[GET] Get Action for Flow Message",
    method: "GET",
    pathTemplate: "/api/flow-messages/{id}/flow-action",
    inputSchema: z.object({
    "id": z.string(),
    "fields[flow-action]": z.array(z.enum(["created", "updated", "definition", "definition.id", "definition.temporary_id", "definition.type", "definition.links", "definition.links.next_if_true", "definition.links.next_if_false", "definition.data", "definition.data.action_output_filter", "definition.data.action_output_filter.condition_groups", "definition.links.next", "definition.data.profile_filter", "definition.data.profile_filter.condition_groups", "definition.data.message", "definition.data.message.from_email", "definition.data.message.from_label", "definition.data.message.reply_to_email", "definition.data.message.cc_email", "definition.data.message.bcc_email", "definition.data.message.subject_line", "definition.data.message.preview_text", "definition.data.message.template_id", "definition.data.message.smart_sending_enabled", "definition.data.message.transactional", "definition.data.message.add_tracking_params", "definition.data.message.custom_tracking_params", "definition.data.message.additional_filters", "definition.data.message.additional_filters.condition_groups", "definition.data.message.name", "definition.data.message.id", "definition.data.status", "definition.data.message.title", "definition.data.message.body", "definition.data.message.sound", "definition.data.message.badge", "definition.data.message.badge_options", "definition.data.message.badge_options.badge_config", "definition.data.message.badge_options.value", "definition.data.message.badge_options.set_from_property", "definition.data.message.image_id", "definition.data.message.dynamic_image", "definition.data.message.video_asset_id", "definition.data.message.on_open", "definition.data.message.ios_link", "definition.data.message.android_link", "definition.data.message.push_type", "definition.data.message.kv_pairs", "definition.data.message.conversion_metric_id", "definition.data.message.shorten_links", "definition.data.message.include_contact_card", "definition.data.message.add_org_prefix", "definition.data.message.add_info_link", "definition.data.message.add_opt_out_language", "definition.data.message.sms_quiet_hours_enabled", "definition.data.message.url", "definition.data.message.headers", "definition.data.message.to_emails", "definition.data.message.vendor_id", "definition.data.unit", "definition.data.value", "definition.data.secondary_value", "definition.data.timezone", "definition.data.delay_until_time", "definition.data.delay_until_weekdays", "definition.data.trigger_filter", "definition.data.trigger_filter.condition_groups", "definition.data.trigger_id", "definition.data.trigger_type", "definition.data.trigger_subtype", "definition.data.profile_operations", "definition.data.target_time", "definition.data.target_days", "definition.data.experiment_status", "definition.data.main_action", "definition.data.main_action.id", "definition.data.main_action.temporary_id", "definition.data.main_action.type", "definition.data.main_action.links", "definition.data.main_action.links.next", "definition.data.main_action.data", "definition.data.main_action.data.message", "definition.data.main_action.data.message.from_email", "definition.data.main_action.data.message.from_label", "definition.data.main_action.data.message.reply_to_email", "definition.data.main_action.data.message.cc_email", "definition.data.main_action.data.message.bcc_email", "definition.data.main_action.data.message.subject_line", "definition.data.main_action.data.message.preview_text", "definition.data.main_action.data.message.template_id", "definition.data.main_action.data.message.smart_sending_enabled", "definition.data.main_action.data.message.transactional", "definition.data.main_action.data.message.add_tracking_params", "definition.data.main_action.data.message.custom_tracking_params", "definition.data.main_action.data.message.additional_filters", "definition.data.main_action.data.message.additional_filters.condition_groups", "definition.data.main_action.data.message.name", "definition.data.main_action.data.message.id", "definition.data.main_action.data.status", "definition.data.main_action.data.message.body", "definition.data.main_action.data.message.image_id", "definition.data.main_action.data.message.dynamic_image", "definition.data.main_action.data.message.shorten_links", "definition.data.main_action.data.message.include_contact_card", "definition.data.main_action.data.message.add_org_prefix", "definition.data.main_action.data.message.add_info_link", "definition.data.main_action.data.message.add_opt_out_language", "definition.data.main_action.data.message.sms_quiet_hours_enabled", "definition.data.current_experiment", "definition.data.current_experiment.id", "definition.data.current_experiment.name", "definition.data.current_experiment.variations", "definition.data.current_experiment.allocations", "definition.data.current_experiment.started", "definition.data.current_experiment.winner_metric", "definition.data.current_experiment.automatic_winner_selection_settings", "definition.data.current_experiment.automatic_winner_selection_settings.enabled", "definition.data.current_experiment.automatic_winner_selection_settings.automatic_end_date", "definition.data.current_experiment.automatic_winner_selection_settings.automatic_end_statistical_certainty", "definition.data.service_configuration", "definition.data.service_configuration.service_method_type", "definition.data.service_configuration.report_id", "definition.data.service_configuration.event_key", "definition.data.service_configuration.event_payload", "definition.data.service_configuration.tracking_company_id", "definition.data.branches", "definition.data.name", "definition.data.on_execution", "definition.data.list_id"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[flow-action]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_action_id_for_flow_message",
    description: "[GET] Get Action ID for Flow Message",
    method: "GET",
    pathTemplate: "/api/flow-messages/{id}/relationships/flow-action",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_template_for_flow_message",
    description: "[GET] Get Template for Flow Message",
    method: "GET",
    pathTemplate: "/api/flow-messages/{id}/template",
    inputSchema: z.object({
    "id": z.string(),
    "fields[template]": z.array(z.enum(["name", "editor_type", "html", "text", "amp", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[template]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_template_id_for_flow_message",
    description: "[GET] Get Template ID for Flow Message",
    method: "GET",
    pathTemplate: "/api/flow-messages/{id}/relationships/template",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_forms",
    description: "[GET] Get Forms",
    method: "GET",
    pathTemplate: "/api/forms",
    inputSchema: z.object({
    "fields[form]": z.array(z.enum(["name", "status", "ab_test", "created_at", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`id`: `any`, `equals`<br>`name`: `any`, `contains`,").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional(),
    "sort": z.enum(["created_at", "-created_at", "updated_at", "-updated_at"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[form]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_form",
    description: "[POST] Create Form",
    method: "POST",
    pathTemplate: "/api/forms",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("form"),
  attributes: z.object({
  definition: z.object({
  versions: z.array(z.object({
  id: z.number().optional(),
  steps: z.array(z.unknown()),
  triggers: z.array(z.unknown()).optional(),
  teasers: z.array(z.unknown()).optional(),
  dynamic_button: z.object({
  id: z.unknown().optional(),
  type: z.unknown(),
  data: z.unknown()
}).optional(),
  name: z.string().optional(),
  styles: z.object({
  wrap_content: z.unknown().optional(),
  border_styles: z.unknown().optional(),
  close_button: z.unknown().optional(),
  margin: z.unknown().optional(),
  padding: z.unknown().optional(),
  minimum_height: z.unknown().optional(),
  width: z.unknown().optional(),
  custom_width: z.unknown().optional(),
  background_image: z.unknown().optional(),
  background_color: z.unknown().optional(),
  input_styles: z.unknown().optional(),
  drop_shadow: z.unknown().optional(),
  overlay_color: z.unknown().optional(),
  rich_text_styles: z.unknown().optional(),
  mobile_overlay: z.unknown().optional(),
  banner_styles: z.unknown().optional()
}).optional(),
  properties: z.object({
  side_image_settings: z.unknown().optional(),
  click_outside_to_close: z.unknown().optional(),
  rule_based_trigger_evaluation: z.unknown().optional(),
  record_utm_params_on_submit: z.unknown().optional(),
  show_close_button: z.unknown().optional()
}).optional(),
  type: z.enum(["banner", "embed", "flyout", "full_screen", "popup"]).optional(),
  location: z.enum(["bottom_center", "bottom_left", "bottom_right", "center_left", "center_right", "top_center", "top_left", "top_right"]).optional(),
  status: z.enum(["draft", "live"]).optional(),
  ab_test: z.boolean().optional(),
  specialties: z.array(z.unknown()).optional()
}))
}),
  status: z.enum(["draft", "live"]),
  ab_test: z.boolean(),
  name: z.string()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_form",
    description: "[GET] Get Form",
    method: "GET",
    pathTemplate: "/api/forms/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the form"),
    "fields[form]": z.array(z.enum(["status", "ab_test", "name", "definition", "definition.versions", "created_at", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[form]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "delete_form",
    description: "[DELETE] Delete Form",
    method: "DELETE",
    pathTemplate: "/api/forms/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the form")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_form_version",
    description: "[GET] Get Form Version",
    method: "GET",
    pathTemplate: "/api/form-versions/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the form version"),
    "fields[form-version]": z.array(z.enum(["form_type", "variation_name", "ab_test", "ab_test.variation_name", "status", "created_at", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[form-version]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_versions_for_form",
    description: "[GET] Get Versions for Form",
    method: "GET",
    pathTemplate: "/api/forms/{id}/form-versions",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the form"),
    "fields[form-version]": z.array(z.enum(["form_type", "variation_name", "ab_test", "ab_test.variation_name", "status", "created_at", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`form_type`: `any`, `equals`<br>`status`: `equals`<").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional(),
    "sort": z.enum(["created_at", "-created_at", "updated_at", "-updated_at"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[form-version]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_version_ids_for_form",
    description: "[GET] Get Version IDs for Form",
    method: "GET",
    pathTemplate: "/api/forms/{id}/relationships/form-versions",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the form"),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`form_type`: `any`, `equals`<br>`status`: `equals`<").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional(),
    "sort": z.enum(["created_at", "-created_at", "updated_at", "-updated_at"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_form_for_form_version",
    description: "[GET] Get Form for Form Version",
    method: "GET",
    pathTemplate: "/api/form-versions/{id}/form",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the form version"),
    "fields[form]": z.array(z.enum(["name", "status", "ab_test", "created_at", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[form]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_form_id_for_form_version",
    description: "[GET] Get Form ID for Form Version",
    method: "GET",
    pathTemplate: "/api/form-versions/{id}/relationships/form",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the form version")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_images",
    description: "[GET] Get Images",
    method: "GET",
    pathTemplate: "/api/images",
    inputSchema: z.object({
    "fields[image]": z.array(z.enum(["name", "image_url", "format", "size", "hidden", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`id`: `any`, `equals`<br>`updated_at`: `greater-or-").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional(),
    "sort": z.enum(["format", "-format", "id", "-id", "name", "-name", "size", "-size", "updated_at", "-updated_at"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[image]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "upload_image_from_url",
    description: "[POST] Upload Image From URL",
    method: "POST",
    pathTemplate: "/api/images",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("image"),
  attributes: z.object({
  name: z.string().optional(),
  import_from_url: z.string(),
  hidden: z.boolean().optional()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_image",
    description: "[GET] Get Image",
    method: "GET",
    pathTemplate: "/api/images/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the image"),
    "fields[image]": z.array(z.enum(["name", "image_url", "format", "size", "hidden", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[image]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_image",
    description: "[PATCH] Update Image",
    method: "PATCH",
    pathTemplate: "/api/images/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the image"),
    "body": z.object({
  data: z.object({
  type: z.literal("image"),
  id: z.string(),
  attributes: z.object({
  name: z.string().optional(),
  hidden: z.boolean().optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "upload_image_from_file",
    description: "[POST] Upload Image From File",
    method: "POST",
    pathTemplate: "/api/image-upload",
    inputSchema: z.object({}),
    params: [],
    hasBody: false,
  },
  {
    name: "get_lists",
    description: "[GET] Get Lists",
    method: "GET",
    pathTemplate: "/api/lists",
    inputSchema: z.object({
    "fields[flow]": z.array(z.enum(["name", "status", "archived", "created", "updated", "trigger_type"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[list]": z.array(z.enum(["name", "created", "updated", "opt_in_process"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`name`: `any`, `equals`<br>`id`: `any`, `equals`<br").optional(),
    "include": z.array(z.enum(["flow-triggers", "tags"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created", "-created", "id", "-id", "name", "-name", "updated", "-updated"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[flow]","in":"query","required":false},{"name":"fields[list]","in":"query","required":false},{"name":"fields[tag]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"include","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_list",
    description: "[POST] Create List",
    method: "POST",
    pathTemplate: "/api/lists",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("list"),
  attributes: z.object({
  name: z.string(),
  opt_in_process: z.enum(["double_opt_in", "single_opt_in"]).optional()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_list",
    description: "[GET] Get List",
    method: "GET",
    pathTemplate: "/api/lists/{id}",
    inputSchema: z.object({
    "id": z.string().describe("Primary key that uniquely identifies this list. Generated by Klaviyo."),
    "additional-fields[list]": z.array(z.literal("profile_count")).describe("Request additional fields not included by default in the response. Supported values: 'profile_count'").optional(),
    "fields[flow]": z.array(z.enum(["name", "status", "archived", "created", "updated", "trigger_type"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[list]": z.array(z.enum(["name", "created", "updated", "opt_in_process", "profile_count"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.enum(["flow-triggers", "tags"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"additional-fields[list]","in":"query","required":false},{"name":"fields[flow]","in":"query","required":false},{"name":"fields[list]","in":"query","required":false},{"name":"fields[tag]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_list",
    description: "[PATCH] Update List",
    method: "PATCH",
    pathTemplate: "/api/lists/{id}",
    inputSchema: z.object({
    "id": z.string().describe("Primary key that uniquely identifies this list. Generated by Klaviyo."),
    "body": z.object({
  data: z.object({
  type: z.literal("list"),
  id: z.string(),
  attributes: z.object({
  name: z.string().optional(),
  opt_in_process: z.enum(["double_opt_in", "single_opt_in"]).optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_list",
    description: "[DELETE] Delete List",
    method: "DELETE",
    pathTemplate: "/api/lists/{id}",
    inputSchema: z.object({
    "id": z.string().describe("Primary key that uniquely identifies this list. Generated by Klaviyo.")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_tags_for_list",
    description: "[GET] Get Tags for List",
    method: "GET",
    pathTemplate: "/api/lists/{id}/tags",
    inputSchema: z.object({
    "id": z.string().describe("Primary key that uniquely identifies this list. Generated by Klaviyo."),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[tag]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_tag_ids_for_list",
    description: "[GET] Get Tag IDs for List",
    method: "GET",
    pathTemplate: "/api/lists/{id}/relationships/tags",
    inputSchema: z.object({
    "id": z.string().describe("Primary key that uniquely identifies this list. Generated by Klaviyo.")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_profiles_for_list",
    description: "[GET] Get Profiles for List",
    method: "GET",
    pathTemplate: "/api/lists/{id}/profiles",
    inputSchema: z.object({
    "id": z.string().describe("Primary key that uniquely identifies this list. Generated by Klaviyo."),
    "additional-fields[profile]": z.array(z.enum(["subscriptions", "predictive_analytics"])).describe("Request additional fields not included by default in the response. Supported values: 'subscriptions', 'predictive_analytics'").optional(),
    "fields[profile]": z.array(z.enum(["email", "phone_number", "external_id", "first_name", "last_name", "organization", "locale", "title", "image", "created", "updated", "last_event_date", "location", "location.address1", "location.address2", "location.city", "location.country", "location.latitude", "location.longitude", "location.region", "location.zip", "location.timezone", "location.ip", "properties", "joined_group_at", "subscriptions", "subscriptions.email", "subscriptions.email.marketing", "subscriptions.email.marketing.can_receive_email_marketing", "subscriptions.email.marketing.consent", "subscriptions.email.marketing.consent_timestamp", "subscriptions.email.marketing.last_updated", "subscriptions.email.marketing.method", "subscriptions.email.marketing.method_detail", "subscriptions.email.marketing.custom_method_detail", "subscriptions.email.marketing.double_optin", "subscriptions.email.marketing.suppression", "subscriptions.email.marketing.list_suppressions", "subscriptions.sms", "subscriptions.sms.marketing", "subscriptions.sms.marketing.can_receive_sms_marketing", "subscriptions.sms.marketing.consent", "subscriptions.sms.marketing.consent_timestamp", "subscriptions.sms.marketing.method", "subscriptions.sms.marketing.method_detail", "subscriptions.sms.marketing.last_updated", "subscriptions.sms.transactional", "subscriptions.sms.transactional.can_receive_sms_transactional", "subscriptions.sms.transactional.consent", "subscriptions.sms.transactional.consent_timestamp", "subscriptions.sms.transactional.method", "subscriptions.sms.transactional.method_detail", "subscriptions.sms.transactional.last_updated", "subscriptions.mobile_push", "subscriptions.mobile_push.marketing", "subscriptions.mobile_push.marketing.can_receive_push_marketing", "subscriptions.mobile_push.marketing.consent", "subscriptions.mobile_push.marketing.consent_timestamp", "subscriptions.whatsapp", "subscriptions.whatsapp.marketing", "subscriptions.whatsapp.marketing.consent", "subscriptions.whatsapp.marketing.consent_timestamp", "subscriptions.whatsapp.marketing.last_updated", "subscriptions.whatsapp.marketing.created_timestamp", "subscriptions.whatsapp.marketing.metadata", "subscriptions.whatsapp.marketing.can_receive", "subscriptions.whatsapp.marketing.valid_until", "subscriptions.whatsapp.marketing.phone_number", "subscriptions.whatsapp.transactional", "subscriptions.whatsapp.transactional.consent", "subscriptions.whatsapp.transactional.consent_timestamp", "subscriptions.whatsapp.transactional.last_updated", "subscriptions.whatsapp.transactional.created_timestamp", "subscriptions.whatsapp.transactional.metadata", "subscriptions.whatsapp.transactional.can_receive", "subscriptions.whatsapp.transactional.valid_until", "subscriptions.whatsapp.transactional.phone_number", "subscriptions.whatsapp.conversational", "subscriptions.whatsapp.conversational.consent", "subscriptions.whatsapp.conversational.consent_timestamp", "subscriptions.whatsapp.conversational.last_updated", "subscriptions.whatsapp.conversational.created_timestamp", "subscriptions.whatsapp.conversational.metadata", "subscriptions.whatsapp.conversational.can_receive", "subscriptions.whatsapp.conversational.valid_until", "subscriptions.whatsapp.conversational.phone_number", "predictive_analytics", "predictive_analytics.historic_clv", "predictive_analytics.predicted_clv", "predictive_analytics.total_clv", "predictive_analytics.historic_number_of_orders", "predictive_analytics.predicted_number_of_orders", "predictive_analytics.average_days_between_orders", "predictive_analytics.average_order_value", "predictive_analytics.churn_probability", "predictive_analytics.expected_date_of_next_order", "predictive_analytics.ranked_channel_affinity"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`email`: `any`, `equals`<br>`phone_number`: `any`, ").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional(),
    "sort": z.enum(["joined_group_at", "-joined_group_at"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"additional-fields[profile]","in":"query","required":false},{"name":"fields[profile]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_profile_ids_for_list",
    description: "[GET] Get Profile IDs for List",
    method: "GET",
    pathTemplate: "/api/lists/{id}/relationships/profiles",
    inputSchema: z.object({
    "id": z.string().describe("Primary key that uniquely identifies this list. Generated by Klaviyo."),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`email`: `any`, `equals`<br>`phone_number`: `any`, ").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional(),
    "sort": z.enum(["joined_group_at", "-joined_group_at"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "add_profiles_to_list",
    description: "[POST] Add Profiles to List",
    method: "POST",
    pathTemplate: "/api/lists/{id}/relationships/profiles",
    inputSchema: z.object({
    "id": z.string(),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("profile"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "remove_profiles_from_list",
    description: "[DELETE] Remove Profiles from List",
    method: "DELETE",
    pathTemplate: "/api/lists/{id}/relationships/profiles",
    inputSchema: z.object({
    "id": z.string(),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("profile"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "get_flows_triggered_by_list",
    description: "[GET] Get Flows Triggered by List",
    method: "GET",
    pathTemplate: "/api/lists/{id}/flow-triggers",
    inputSchema: z.object({
    "id": z.string().describe("Primary key that uniquely identifies this list. Generated by Klaviyo."),
    "fields[flow]": z.array(z.enum(["name", "status", "archived", "created", "updated", "trigger_type"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[flow]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_ids_for_flows_triggered_by_list",
    description: "[GET] Get IDs for Flows Triggered by List",
    method: "GET",
    pathTemplate: "/api/lists/{id}/relationships/flow-triggers",
    inputSchema: z.object({
    "id": z.string().describe("Primary key that uniquely identifies this list. Generated by Klaviyo.")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_metrics",
    description: "[GET] Get Metrics",
    method: "GET",
    pathTemplate: "/api/metrics",
    inputSchema: z.object({
    "fields[flow]": z.array(z.enum(["name", "status", "archived", "created", "updated", "trigger_type"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[metric]": z.array(z.enum(["name", "created", "updated", "integration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`integration.name`: `equals`<br>`integration.catego").optional(),
    "include": z.array(z.literal("flow-triggers")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional()
  }),
    params: [{"name":"fields[flow]","in":"query","required":false},{"name":"fields[metric]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"include","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_metric",
    description: "[GET] Get Metric",
    method: "GET",
    pathTemplate: "/api/metrics/{id}",
    inputSchema: z.object({
    "id": z.string().describe("Metric ID"),
    "fields[flow]": z.array(z.enum(["name", "status", "archived", "created", "updated", "trigger_type"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[metric]": z.array(z.enum(["name", "created", "updated", "integration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("flow-triggers")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[flow]","in":"query","required":false},{"name":"fields[metric]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_metric_property",
    description: "[GET] Get Metric Property",
    method: "GET",
    pathTemplate: "/api/metric-properties/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the metric property"),
    "additional-fields[metric-property]": z.array(z.literal("sample_values")).describe("Request additional fields not included by default in the response. Supported values: 'sample_values'").optional(),
    "fields[metric-property]": z.array(z.enum(["label", "property", "inferred_type", "sample_values"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[metric]": z.array(z.enum(["name", "created", "updated", "integration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("metric")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"additional-fields[metric-property]","in":"query","required":false},{"name":"fields[metric-property]","in":"query","required":false},{"name":"fields[metric]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_custom_metrics",
    description: "[GET] Get Custom Metrics",
    method: "GET",
    pathTemplate: "/api/custom-metrics",
    inputSchema: z.object({
    "fields[custom-metric]": z.array(z.enum(["name", "created", "updated", "definition", "definition.aggregation_method", "definition.metric_groups"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[metric]": z.array(z.enum(["name", "created", "updated", "integration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("metrics")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"fields[custom-metric]","in":"query","required":false},{"name":"fields[metric]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_custom_metric",
    description: "[POST] Create Custom Metric",
    method: "POST",
    pathTemplate: "/api/custom-metrics",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("custom-metric"),
  attributes: z.object({
  name: z.string(),
  definition: z.object({
  aggregation_method: z.enum(["count", "value"]),
  metric_groups: z.array(z.object({
  metric_id: z.string(),
  metric_filters: z.array(z.unknown()).optional(),
  value_property: z.string().optional()
}))
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_custom_metric",
    description: "[GET] Get Custom Metric",
    method: "GET",
    pathTemplate: "/api/custom-metrics/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the custom metric"),
    "fields[custom-metric]": z.array(z.enum(["name", "created", "updated", "definition", "definition.aggregation_method", "definition.metric_groups"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[metric]": z.array(z.enum(["name", "created", "updated", "integration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("metrics")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[custom-metric]","in":"query","required":false},{"name":"fields[metric]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_custom_metric",
    description: "[PATCH] Update Custom Metric",
    method: "PATCH",
    pathTemplate: "/api/custom-metrics/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the custom metric"),
    "body": z.object({
  data: z.object({
  type: z.literal("custom-metric"),
  id: z.string(),
  attributes: z.object({
  name: z.string().optional(),
  definition: z.object({
  aggregation_method: z.enum(["count", "value"]),
  metric_groups: z.array(z.object({
  metric_id: z.string(),
  metric_filters: z.array(z.unknown()).optional(),
  value_property: z.string().optional()
}))
}).optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_custom_metric",
    description: "[DELETE] Delete Custom Metric",
    method: "DELETE",
    pathTemplate: "/api/custom-metrics/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the custom metric")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_mapped_metrics",
    description: "[GET] Get Mapped Metrics",
    method: "GET",
    pathTemplate: "/api/mapped-metrics",
    inputSchema: z.object({
    "fields[custom-metric]": z.array(z.enum(["name", "created", "updated", "definition", "definition.aggregation_method", "definition.metric_groups"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[mapped-metric]": z.array(z.literal("updated")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[metric]": z.array(z.enum(["name", "created", "updated", "integration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.enum(["custom-metric", "metric"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"fields[custom-metric]","in":"query","required":false},{"name":"fields[mapped-metric]","in":"query","required":false},{"name":"fields[metric]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_mapped_metric",
    description: "[GET] Get Mapped Metric",
    method: "GET",
    pathTemplate: "/api/mapped-metrics/{id}",
    inputSchema: z.object({
    "id": z.enum(["added_to_cart", "cancelled_sales", "ordered_product", "refunded_sales", "revenue", "started_checkout", "viewed_product"]).describe("The type of mapping."),
    "fields[custom-metric]": z.array(z.enum(["name", "created", "updated", "definition", "definition.aggregation_method", "definition.metric_groups"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[mapped-metric]": z.array(z.literal("updated")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[metric]": z.array(z.enum(["name", "created", "updated", "integration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.enum(["custom-metric", "metric"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[custom-metric]","in":"query","required":false},{"name":"fields[mapped-metric]","in":"query","required":false},{"name":"fields[metric]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_mapped_metric",
    description: "[PATCH] Update Mapped Metric",
    method: "PATCH",
    pathTemplate: "/api/mapped-metrics/{id}",
    inputSchema: z.object({
    "id": z.enum(["added_to_cart", "cancelled_sales", "ordered_product", "refunded_sales", "revenue", "started_checkout", "viewed_product"]).describe("The type of mapping."),
    "body": z.object({
  data: z.object({
  type: z.literal("mapped-metric"),
  id: z.enum(["added_to_cart", "cancelled_sales", "ordered_product", "refunded_sales", "revenue", "started_checkout", "viewed_product"]),
  relationships: z.object({
  metric: z.object({
  data: z.object({
  type: z.literal("metric"),
  id: z.string()
}).optional()
}).optional(),
  "custom-metric": z.object({
  data: z.object({
  type: z.literal("custom-metric"),
  id: z.string()
}).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "query_metric_aggregates",
    description: "[POST] Query Metric Aggregates",
    method: "POST",
    pathTemplate: "/api/metric-aggregates",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("metric-aggregate"),
  attributes: z.object({
  metric_id: z.string(),
  page_cursor: z.string().optional(),
  measurements: z.array(z.enum(["count", "sum_value", "unique"])),
  interval: z.enum(["day", "hour", "month", "week"]).optional(),
  page_size: z.number().optional(),
  by: z.array(z.enum(["$attributed_channel", "$attributed_flow", "$attributed_message", "$attributed_variation", "$campaign_channel", "$flow", "$flow_channel", "$message", "$message_send_cohort", "$usage_amount", "$value_currency", "$variation", "$variation_send_cohort", "Bot Click", "Bounce Type", "Campaign Name", "Client Canonical", "Client Name", "Client Type", "Email Domain", "Failure Source", "Failure Type", "From Number", "From Phone Region", "Inbox Provider", "List", "Message Name", "Message Type", "Method", "Segment Count", "Subject", "To Number", "To Phone Region", "URL", "form_id"])).optional(),
  return_fields: z.array(z.string()).optional(),
  filter: z.array(z.string()),
  timezone: z.string().optional(),
  sort: z.enum(["$attributed_channel", "-$attributed_channel", "$attributed_flow", "-$attributed_flow", "$attributed_message", "-$attributed_message", "$attributed_variation", "-$attributed_variation", "$campaign_channel", "-$campaign_channel", "$flow", "-$flow", "$flow_channel", "-$flow_channel", "$message", "-$message", "$message_send_cohort", "-$message_send_cohort", "$usage_amount", "-$usage_amount", "$value_currency", "-$value_currency", "$variation", "-$variation", "$variation_send_cohort", "-$variation_send_cohort", "Bot Click", "-Bot Click", "Bounce Type", "-Bounce Type", "Campaign Name", "-Campaign Name", "Client Canonical", "-Client Canonical", "Client Name", "-Client Name", "Client Type", "-Client Type", "Email Domain", "-Email Domain", "Failure Source", "-Failure Source", "Failure Type", "-Failure Type", "From Number", "-From Number", "From Phone Region", "-From Phone Region", "Inbox Provider", "-Inbox Provider", "List", "-List", "Message Name", "-Message Name", "Message Type", "-Message Type", "Method", "-Method", "Segment Count", "-Segment Count", "Subject", "-Subject", "To Number", "-To Number", "To Phone Region", "-To Phone Region", "URL", "-URL", "count", "-count", "form_id", "-form_id", "sum_value", "-sum_value", "unique", "-unique"]).optional()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_flows_triggered_by_metric",
    description: "[GET] Get Flows Triggered by Metric",
    method: "GET",
    pathTemplate: "/api/metrics/{id}/flow-triggers",
    inputSchema: z.object({
    "id": z.string(),
    "fields[flow]": z.array(z.enum(["name", "status", "archived", "created", "updated", "trigger_type"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[flow]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_ids_for_flows_triggered_by_metric",
    description: "[GET] Get IDs for Flows Triggered by Metric",
    method: "GET",
    pathTemplate: "/api/metrics/{id}/relationships/flow-triggers",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_properties_for_metric",
    description: "[GET] Get Properties for Metric",
    method: "GET",
    pathTemplate: "/api/metrics/{id}/metric-properties",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the metric"),
    "additional-fields[metric-property]": z.array(z.literal("sample_values")).describe("Request additional fields not included by default in the response. Supported values: 'sample_values'").optional(),
    "fields[metric-property]": z.array(z.enum(["label", "property", "inferred_type", "sample_values"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"additional-fields[metric-property]","in":"query","required":false},{"name":"fields[metric-property]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_property_ids_for_metric",
    description: "[GET] Get Property IDs for Metric",
    method: "GET",
    pathTemplate: "/api/metrics/{id}/relationships/metric-properties",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the metric")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_metric_for_metric_property",
    description: "[GET] Get Metric for Metric Property",
    method: "GET",
    pathTemplate: "/api/metric-properties/{id}/metric",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the metric property"),
    "fields[metric]": z.array(z.enum(["name", "created", "updated", "integration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[metric]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_metric_id_for_metric_property",
    description: "[GET] Get Metric ID for Metric Property",
    method: "GET",
    pathTemplate: "/api/metric-properties/{id}/relationships/metric",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the metric property")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_metrics_for_custom_metric",
    description: "[GET] Get Metrics for Custom Metric",
    method: "GET",
    pathTemplate: "/api/custom-metrics/{id}/metrics",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the custom metric"),
    "fields[metric]": z.array(z.enum(["name", "created", "updated", "integration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[metric]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_metric_ids_for_custom_metric",
    description: "[GET] Get Metric IDs for Custom Metric",
    method: "GET",
    pathTemplate: "/api/custom-metrics/{id}/relationships/metrics",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the custom metric")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_metric_for_mapped_metric",
    description: "[GET] Get Metric for Mapped Metric",
    method: "GET",
    pathTemplate: "/api/mapped-metrics/{id}/metric",
    inputSchema: z.object({
    "id": z.enum(["added_to_cart", "cancelled_sales", "ordered_product", "refunded_sales", "revenue", "started_checkout", "viewed_product"]).describe("The type of mapping."),
    "fields[metric]": z.array(z.enum(["name", "created", "updated", "integration"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[metric]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_metric_id_for_mapped_metric",
    description: "[GET] Get Metric ID for Mapped Metric",
    method: "GET",
    pathTemplate: "/api/mapped-metrics/{id}/relationships/metric",
    inputSchema: z.object({
    "id": z.enum(["added_to_cart", "cancelled_sales", "ordered_product", "refunded_sales", "revenue", "started_checkout", "viewed_product"]).describe("The type of mapping.")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_custom_metric_for_mapped_metric",
    description: "[GET] Get Custom Metric for Mapped Metric",
    method: "GET",
    pathTemplate: "/api/mapped-metrics/{id}/custom-metric",
    inputSchema: z.object({
    "id": z.enum(["added_to_cart", "cancelled_sales", "ordered_product", "refunded_sales", "revenue", "started_checkout", "viewed_product"]).describe("The type of mapping."),
    "fields[custom-metric]": z.array(z.enum(["name", "created", "updated", "definition", "definition.aggregation_method", "definition.metric_groups"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[custom-metric]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_custom_metric_id_for_mapped_metric",
    description: "[GET] Get Custom Metric ID for Mapped Metric",
    method: "GET",
    pathTemplate: "/api/mapped-metrics/{id}/relationships/custom-metric",
    inputSchema: z.object({
    "id": z.enum(["added_to_cart", "cancelled_sales", "ordered_product", "refunded_sales", "revenue", "started_checkout", "viewed_product"]).describe("The type of mapping.")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_profiles",
    description: "[GET] Get Profiles",
    method: "GET",
    pathTemplate: "/api/profiles",
    inputSchema: z.object({
    "additional-fields[profile]": z.array(z.enum(["subscriptions", "predictive_analytics"])).describe("Request additional fields not included by default in the response. Supported values: 'subscriptions', 'predictive_analytics'").optional(),
    "fields[profile]": z.array(z.enum(["email", "phone_number", "external_id", "first_name", "last_name", "organization", "locale", "title", "image", "created", "updated", "last_event_date", "location", "location.address1", "location.address2", "location.city", "location.country", "location.latitude", "location.longitude", "location.region", "location.zip", "location.timezone", "location.ip", "properties", "subscriptions", "subscriptions.email", "subscriptions.email.marketing", "subscriptions.email.marketing.can_receive_email_marketing", "subscriptions.email.marketing.consent", "subscriptions.email.marketing.consent_timestamp", "subscriptions.email.marketing.last_updated", "subscriptions.email.marketing.method", "subscriptions.email.marketing.method_detail", "subscriptions.email.marketing.custom_method_detail", "subscriptions.email.marketing.double_optin", "subscriptions.email.marketing.suppression", "subscriptions.email.marketing.list_suppressions", "subscriptions.sms", "subscriptions.sms.marketing", "subscriptions.sms.marketing.can_receive_sms_marketing", "subscriptions.sms.marketing.consent", "subscriptions.sms.marketing.consent_timestamp", "subscriptions.sms.marketing.method", "subscriptions.sms.marketing.method_detail", "subscriptions.sms.marketing.last_updated", "subscriptions.sms.transactional", "subscriptions.sms.transactional.can_receive_sms_transactional", "subscriptions.sms.transactional.consent", "subscriptions.sms.transactional.consent_timestamp", "subscriptions.sms.transactional.method", "subscriptions.sms.transactional.method_detail", "subscriptions.sms.transactional.last_updated", "subscriptions.mobile_push", "subscriptions.mobile_push.marketing", "subscriptions.mobile_push.marketing.can_receive_push_marketing", "subscriptions.mobile_push.marketing.consent", "subscriptions.mobile_push.marketing.consent_timestamp", "subscriptions.whatsapp", "subscriptions.whatsapp.marketing", "subscriptions.whatsapp.marketing.consent", "subscriptions.whatsapp.marketing.consent_timestamp", "subscriptions.whatsapp.marketing.last_updated", "subscriptions.whatsapp.marketing.created_timestamp", "subscriptions.whatsapp.marketing.metadata", "subscriptions.whatsapp.marketing.can_receive", "subscriptions.whatsapp.marketing.valid_until", "subscriptions.whatsapp.marketing.phone_number", "subscriptions.whatsapp.transactional", "subscriptions.whatsapp.transactional.consent", "subscriptions.whatsapp.transactional.consent_timestamp", "subscriptions.whatsapp.transactional.last_updated", "subscriptions.whatsapp.transactional.created_timestamp", "subscriptions.whatsapp.transactional.metadata", "subscriptions.whatsapp.transactional.can_receive", "subscriptions.whatsapp.transactional.valid_until", "subscriptions.whatsapp.transactional.phone_number", "subscriptions.whatsapp.conversational", "subscriptions.whatsapp.conversational.consent", "subscriptions.whatsapp.conversational.consent_timestamp", "subscriptions.whatsapp.conversational.last_updated", "subscriptions.whatsapp.conversational.created_timestamp", "subscriptions.whatsapp.conversational.metadata", "subscriptions.whatsapp.conversational.can_receive", "subscriptions.whatsapp.conversational.valid_until", "subscriptions.whatsapp.conversational.phone_number", "predictive_analytics", "predictive_analytics.historic_clv", "predictive_analytics.predicted_clv", "predictive_analytics.total_clv", "predictive_analytics.historic_number_of_orders", "predictive_analytics.predicted_number_of_orders", "predictive_analytics.average_days_between_orders", "predictive_analytics.average_order_value", "predictive_analytics.churn_probability", "predictive_analytics.expected_date_of_next_order", "predictive_analytics.ranked_channel_affinity"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[push-token]": z.array(z.enum(["created", "token", "enablement_status", "platform", "vendor", "background", "recorded_date", "metadata", "metadata.device_id", "metadata.klaviyo_sdk", "metadata.sdk_version", "metadata.device_model", "metadata.os_name", "metadata.os_version", "metadata.manufacturer", "metadata.app_name", "metadata.app_version", "metadata.app_build", "metadata.app_id", "metadata.environment"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`id`: `any`, `equals`<br>`email`: `any`, `equals`<b").optional(),
    "include": z.array(z.literal("push-tokens")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional(),
    "sort": z.enum(["created", "-created", "email", "-email", "id", "-id", "subscriptions.email.marketing.list_suppressions.timestamp", "-subscriptions.email.marketing.list_suppressions.timestamp", "subscriptions.email.marketing.suppression.timestamp", "-subscriptions.email.marketing.suppression.timestamp", "updated", "-updated"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"additional-fields[profile]","in":"query","required":false},{"name":"fields[profile]","in":"query","required":false},{"name":"fields[push-token]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"include","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_profile",
    description: "[POST] Create Profile",
    method: "POST",
    pathTemplate: "/api/profiles",
    inputSchema: z.object({
    "additional-fields[profile]": z.array(z.enum(["subscriptions", "predictive_analytics"])).describe("Request additional fields not included by default in the response. Supported values: 'subscriptions', 'predictive_analytics'").optional(),
    "body": z.object({
  data: z.object({
  type: z.literal("profile"),
  attributes: z.object({
  email: z.string().optional(),
  phone_number: z.string().optional(),
  external_id: z.string().optional(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  organization: z.string().optional(),
  locale: z.string().optional(),
  title: z.string().optional(),
  image: z.string().optional(),
  location: z.object({
  address1: z.string().optional(),
  address2: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  latitude: z.union([z.string(), z.number()]).optional(),
  longitude: z.union([z.string(), z.number()]).optional(),
  region: z.string().optional(),
  zip: z.string().optional(),
  timezone: z.string().optional(),
  ip: z.string().optional()
}).optional(),
  properties: z.record(z.unknown()).optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"additional-fields[profile]","in":"query","required":false}],
    hasBody: true,
  },
  {
    name: "get_profile",
    description: "[GET] Get Profile",
    method: "GET",
    pathTemplate: "/api/profiles/{id}",
    inputSchema: z.object({
    "id": z.string(),
    "additional-fields[profile]": z.array(z.enum(["subscriptions", "predictive_analytics"])).describe("Request additional fields not included by default in the response. Supported values: 'subscriptions', 'predictive_analytics'").optional(),
    "fields[list]": z.array(z.enum(["name", "created", "updated", "opt_in_process"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[profile]": z.array(z.enum(["email", "phone_number", "external_id", "first_name", "last_name", "organization", "locale", "title", "image", "created", "updated", "last_event_date", "location", "location.address1", "location.address2", "location.city", "location.country", "location.latitude", "location.longitude", "location.region", "location.zip", "location.timezone", "location.ip", "properties", "subscriptions", "subscriptions.email", "subscriptions.email.marketing", "subscriptions.email.marketing.can_receive_email_marketing", "subscriptions.email.marketing.consent", "subscriptions.email.marketing.consent_timestamp", "subscriptions.email.marketing.last_updated", "subscriptions.email.marketing.method", "subscriptions.email.marketing.method_detail", "subscriptions.email.marketing.custom_method_detail", "subscriptions.email.marketing.double_optin", "subscriptions.email.marketing.suppression", "subscriptions.email.marketing.list_suppressions", "subscriptions.sms", "subscriptions.sms.marketing", "subscriptions.sms.marketing.can_receive_sms_marketing", "subscriptions.sms.marketing.consent", "subscriptions.sms.marketing.consent_timestamp", "subscriptions.sms.marketing.method", "subscriptions.sms.marketing.method_detail", "subscriptions.sms.marketing.last_updated", "subscriptions.sms.transactional", "subscriptions.sms.transactional.can_receive_sms_transactional", "subscriptions.sms.transactional.consent", "subscriptions.sms.transactional.consent_timestamp", "subscriptions.sms.transactional.method", "subscriptions.sms.transactional.method_detail", "subscriptions.sms.transactional.last_updated", "subscriptions.mobile_push", "subscriptions.mobile_push.marketing", "subscriptions.mobile_push.marketing.can_receive_push_marketing", "subscriptions.mobile_push.marketing.consent", "subscriptions.mobile_push.marketing.consent_timestamp", "subscriptions.whatsapp", "subscriptions.whatsapp.marketing", "subscriptions.whatsapp.marketing.consent", "subscriptions.whatsapp.marketing.consent_timestamp", "subscriptions.whatsapp.marketing.last_updated", "subscriptions.whatsapp.marketing.created_timestamp", "subscriptions.whatsapp.marketing.metadata", "subscriptions.whatsapp.marketing.can_receive", "subscriptions.whatsapp.marketing.valid_until", "subscriptions.whatsapp.marketing.phone_number", "subscriptions.whatsapp.transactional", "subscriptions.whatsapp.transactional.consent", "subscriptions.whatsapp.transactional.consent_timestamp", "subscriptions.whatsapp.transactional.last_updated", "subscriptions.whatsapp.transactional.created_timestamp", "subscriptions.whatsapp.transactional.metadata", "subscriptions.whatsapp.transactional.can_receive", "subscriptions.whatsapp.transactional.valid_until", "subscriptions.whatsapp.transactional.phone_number", "subscriptions.whatsapp.conversational", "subscriptions.whatsapp.conversational.consent", "subscriptions.whatsapp.conversational.consent_timestamp", "subscriptions.whatsapp.conversational.last_updated", "subscriptions.whatsapp.conversational.created_timestamp", "subscriptions.whatsapp.conversational.metadata", "subscriptions.whatsapp.conversational.can_receive", "subscriptions.whatsapp.conversational.valid_until", "subscriptions.whatsapp.conversational.phone_number", "predictive_analytics", "predictive_analytics.historic_clv", "predictive_analytics.predicted_clv", "predictive_analytics.total_clv", "predictive_analytics.historic_number_of_orders", "predictive_analytics.predicted_number_of_orders", "predictive_analytics.average_days_between_orders", "predictive_analytics.average_order_value", "predictive_analytics.churn_probability", "predictive_analytics.expected_date_of_next_order", "predictive_analytics.ranked_channel_affinity"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[push-token]": z.array(z.enum(["created", "token", "enablement_status", "platform", "vendor", "background", "recorded_date", "metadata", "metadata.device_id", "metadata.klaviyo_sdk", "metadata.sdk_version", "metadata.device_model", "metadata.os_name", "metadata.os_version", "metadata.manufacturer", "metadata.app_name", "metadata.app_version", "metadata.app_build", "metadata.app_id", "metadata.environment"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[segment]": z.array(z.enum(["name", "definition", "definition.condition_groups", "created", "updated", "is_active", "is_processing", "is_starred"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.enum(["lists", "push-tokens", "segments"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"additional-fields[profile]","in":"query","required":false},{"name":"fields[list]","in":"query","required":false},{"name":"fields[profile]","in":"query","required":false},{"name":"fields[push-token]","in":"query","required":false},{"name":"fields[segment]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_profile",
    description: "[PATCH] Update Profile",
    method: "PATCH",
    pathTemplate: "/api/profiles/{id}",
    inputSchema: z.object({
    "id": z.string().describe("Primary key that uniquely identifies this profile. Generated by Klaviyo."),
    "additional-fields[profile]": z.array(z.enum(["subscriptions", "predictive_analytics"])).describe("Request additional fields not included by default in the response. Supported values: 'subscriptions', 'predictive_analytics'").optional(),
    "body": z.object({
  data: z.object({
  type: z.literal("profile"),
  id: z.string(),
  attributes: z.object({
  email: z.string().optional(),
  phone_number: z.string().optional(),
  external_id: z.string().optional(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  organization: z.string().optional(),
  locale: z.string().optional(),
  title: z.string().optional(),
  image: z.string().optional(),
  location: z.object({
  address1: z.string().optional(),
  address2: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  latitude: z.union([z.string(), z.number()]).optional(),
  longitude: z.union([z.string(), z.number()]).optional(),
  region: z.string().optional(),
  zip: z.string().optional(),
  timezone: z.string().optional(),
  ip: z.string().optional()
}).optional(),
  properties: z.record(z.unknown()).optional()
}),
  meta: z.object({
  patch_properties: z.object({
  append: z.record(z.unknown()).optional(),
  unappend: z.record(z.unknown()).optional(),
  unset: z.union([z.string(), z.array(z.string())]).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"additional-fields[profile]","in":"query","required":false}],
    hasBody: true,
  },
  {
    name: "get_bulk_import_profiles_jobs",
    description: "[GET] Get Bulk Import Profiles Jobs",
    method: "GET",
    pathTemplate: "/api/profile-bulk-import-jobs",
    inputSchema: z.object({
    "fields[profile-bulk-import-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "expires_at", "started_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`status`: `any`, `equals`").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional(),
    "sort": z.enum(["created_at", "-created_at"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[profile-bulk-import-job]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "bulk_import_profiles",
    description: "[POST] Bulk Import Profiles",
    method: "POST",
    pathTemplate: "/api/profile-bulk-import-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("profile-bulk-import-job"),
  attributes: z.object({
  profiles: z.object({
  data: z.array(z.object({
  type: z.literal("profile"),
  id: z.string().optional(),
  attributes: z.object({
  email: z.unknown().optional(),
  phone_number: z.unknown().optional(),
  external_id: z.unknown().optional(),
  _kx: z.unknown().optional(),
  first_name: z.unknown().optional(),
  last_name: z.unknown().optional(),
  organization: z.unknown().optional(),
  locale: z.unknown().optional(),
  title: z.unknown().optional(),
  image: z.unknown().optional(),
  location: z.unknown().optional(),
  properties: z.unknown().optional()
}),
  meta: z.object({
  patch_properties: z.unknown().optional()
}).optional()
}))
})
}),
  relationships: z.object({
  lists: z.object({
  data: z.array(z.object({
  type: z.literal("list"),
  id: z.string()
})).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_bulk_import_profiles_job",
    description: "[GET] Get Bulk Import Profiles Job",
    method: "GET",
    pathTemplate: "/api/profile-bulk-import-jobs/{job_id}",
    inputSchema: z.object({
    "job_id": z.string().describe("ID of the job to retrieve."),
    "fields[list]": z.array(z.enum(["name", "created", "updated", "opt_in_process"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[profile-bulk-import-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "failed_count", "completed_at", "expires_at", "started_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("lists")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"job_id","in":"path","required":true},{"name":"fields[list]","in":"query","required":false},{"name":"fields[profile-bulk-import-job]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_bulk_suppress_profiles_jobs",
    description: "[GET] Get Bulk Suppress Profiles Jobs",
    method: "GET",
    pathTemplate: "/api/profile-suppression-bulk-create-jobs",
    inputSchema: z.object({
    "fields[profile-suppression-bulk-create-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "completed_at", "skipped_count"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`status`: `equals`<br>`list_id`: `equals`<br>`segme").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created", "-created"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[profile-suppression-bulk-create-job]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "bulk_suppress_profiles",
    description: "[POST] Bulk Suppress Profiles",
    method: "POST",
    pathTemplate: "/api/profile-suppression-bulk-create-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("profile-suppression-bulk-create-job"),
  attributes: z.object({
  profiles: z.object({
  data: z.array(z.object({
  type: z.literal("profile"),
  attributes: z.object({
  email: z.unknown()
})
}))
}).optional()
}),
  relationships: z.object({
  list: z.object({
  data: z.object({
  type: z.literal("list"),
  id: z.string()
}).optional()
}).optional(),
  segment: z.object({
  data: z.object({
  type: z.literal("segment"),
  id: z.string()
}).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_bulk_suppress_profiles_job",
    description: "[GET] Get Bulk Suppress Profiles Job",
    method: "GET",
    pathTemplate: "/api/profile-suppression-bulk-create-jobs/{job_id}",
    inputSchema: z.object({
    "job_id": z.string().describe("ID of the job to retrieve."),
    "fields[profile-suppression-bulk-create-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "completed_at", "skipped_count"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"job_id","in":"path","required":true},{"name":"fields[profile-suppression-bulk-create-job]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_bulk_unsuppress_profiles_jobs",
    description: "[GET] Get Bulk Unsuppress Profiles Jobs",
    method: "GET",
    pathTemplate: "/api/profile-suppression-bulk-delete-jobs",
    inputSchema: z.object({
    "fields[profile-suppression-bulk-delete-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "completed_at", "skipped_count"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`status`: `equals`<br>`list_id`: `equals`<br>`segme").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created", "-created"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[profile-suppression-bulk-delete-job]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "bulk_unsuppress_profiles",
    description: "[POST] Bulk Unsuppress Profiles",
    method: "POST",
    pathTemplate: "/api/profile-suppression-bulk-delete-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("profile-suppression-bulk-delete-job"),
  attributes: z.object({
  profiles: z.object({
  data: z.array(z.object({
  type: z.literal("profile"),
  attributes: z.object({
  email: z.unknown()
})
}))
}).optional()
}),
  relationships: z.object({
  list: z.object({
  data: z.object({
  type: z.literal("list"),
  id: z.string()
}).optional()
}).optional(),
  segment: z.object({
  data: z.object({
  type: z.literal("segment"),
  id: z.string()
}).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_bulk_unsuppress_profiles_job",
    description: "[GET] Get Bulk Unsuppress Profiles Job",
    method: "GET",
    pathTemplate: "/api/profile-suppression-bulk-delete-jobs/{job_id}",
    inputSchema: z.object({
    "job_id": z.string().describe("ID of the job to retrieve."),
    "fields[profile-suppression-bulk-delete-job]": z.array(z.enum(["status", "created_at", "total_count", "completed_count", "completed_at", "skipped_count"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"job_id","in":"path","required":true},{"name":"fields[profile-suppression-bulk-delete-job]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_push_tokens",
    description: "[GET] Get Push Tokens",
    method: "GET",
    pathTemplate: "/api/push-tokens",
    inputSchema: z.object({
    "fields[profile]": z.array(z.enum(["email", "phone_number", "external_id", "first_name", "last_name", "organization", "locale", "title", "image", "created", "updated", "last_event_date", "location", "location.address1", "location.address2", "location.city", "location.country", "location.latitude", "location.longitude", "location.region", "location.zip", "location.timezone", "location.ip", "properties"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[push-token]": z.array(z.enum(["created", "token", "enablement_status", "platform", "vendor", "background", "recorded_date", "metadata", "metadata.device_id", "metadata.klaviyo_sdk", "metadata.sdk_version", "metadata.device_model", "metadata.os_name", "metadata.os_version", "metadata.manufacturer", "metadata.app_name", "metadata.app_version", "metadata.app_build", "metadata.app_id", "metadata.environment"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`id`: `equals`<br>`profile.id`: `equals`<br>`enable").optional(),
    "include": z.array(z.literal("profile")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional()
  }),
    params: [{"name":"fields[profile]","in":"query","required":false},{"name":"fields[push-token]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"include","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_push_token",
    description: "[POST] Create or Update Push Token",
    method: "POST",
    pathTemplate: "/api/push-tokens",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("push-token"),
  attributes: z.object({
  token: z.string(),
  platform: z.enum(["android", "ios"]),
  enablement_status: z.enum(["AUTHORIZED", "DENIED", "NOT_DETERMINED", "PROVISIONAL", "UNAUTHORIZED"]).optional(),
  vendor: z.enum(["apns", "fcm"]),
  background: z.enum(["AVAILABLE", "DENIED", "RESTRICTED"]).optional(),
  device_metadata: z.object({
  device_id: z.string().optional(),
  klaviyo_sdk: z.enum(["android", "flutter", "flutter_community", "react_native", "swift"]).optional(),
  sdk_version: z.string().optional(),
  device_model: z.string().optional(),
  os_name: z.enum(["android", "ios", "ipados", "macos", "tvos"]).optional(),
  os_version: z.string().optional(),
  manufacturer: z.string().optional(),
  app_name: z.string().optional(),
  app_version: z.string().optional(),
  app_build: z.string().optional(),
  app_id: z.string().optional(),
  environment: z.enum(["debug", "release"]).optional()
}).optional(),
  profile: z.object({
  data: z.object({
  type: z.literal("profile"),
  id: z.string().optional(),
  attributes: z.object({
  phone_number: z.string().optional(),
  external_id: z.string().optional(),
  _kx: z.string().optional(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  organization: z.string().optional(),
  locale: z.string().optional(),
  title: z.string().optional(),
  image: z.string().optional(),
  location: z.object({
  address1: z.unknown().optional(),
  address2: z.unknown().optional(),
  city: z.unknown().optional(),
  country: z.unknown().optional(),
  latitude: z.unknown().optional(),
  longitude: z.unknown().optional(),
  region: z.unknown().optional(),
  zip: z.unknown().optional(),
  timezone: z.unknown().optional(),
  ip: z.unknown().optional()
}).optional(),
  properties: z.record(z.unknown()).optional(),
  meta: z.object({
  patch_properties: z.unknown().optional()
}).optional(),
  email: z.string().optional()
})
})
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_push_token",
    description: "[GET] Get Push Token",
    method: "GET",
    pathTemplate: "/api/push-tokens/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The value of the push token"),
    "fields[profile]": z.array(z.enum(["email", "phone_number", "external_id", "first_name", "last_name", "organization", "locale", "title", "image", "created", "updated", "last_event_date", "location", "location.address1", "location.address2", "location.city", "location.country", "location.latitude", "location.longitude", "location.region", "location.zip", "location.timezone", "location.ip", "properties"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[push-token]": z.array(z.enum(["created", "token", "enablement_status", "platform", "vendor", "background", "recorded_date", "metadata", "metadata.device_id", "metadata.klaviyo_sdk", "metadata.sdk_version", "metadata.device_model", "metadata.os_name", "metadata.os_version", "metadata.manufacturer", "metadata.app_name", "metadata.app_version", "metadata.app_build", "metadata.app_id", "metadata.environment"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("profile")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[profile]","in":"query","required":false},{"name":"fields[push-token]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "delete_push_token",
    description: "[DELETE] Delete Push Token",
    method: "DELETE",
    pathTemplate: "/api/push-tokens/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The value of the push token to delete")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "create_or_update_profile",
    description: "[POST] Create or Update Profile",
    method: "POST",
    pathTemplate: "/api/profile-import",
    inputSchema: z.object({
    "additional-fields[profile]": z.array(z.enum(["subscriptions", "predictive_analytics"])).describe("Request additional fields not included by default in the response. Supported values: 'subscriptions', 'predictive_analytics'").optional(),
    "body": z.object({
  data: z.object({
  type: z.literal("profile"),
  id: z.string().optional(),
  attributes: z.object({
  email: z.string().optional(),
  phone_number: z.string().optional(),
  external_id: z.string().optional(),
  _kx: z.string().optional(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  organization: z.string().optional(),
  locale: z.string().optional(),
  title: z.string().optional(),
  image: z.string().optional(),
  location: z.object({
  address1: z.string().optional(),
  address2: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  latitude: z.union([z.string(), z.number()]).optional(),
  longitude: z.union([z.string(), z.number()]).optional(),
  region: z.string().optional(),
  zip: z.string().optional(),
  timezone: z.string().optional(),
  ip: z.string().optional()
}).optional(),
  properties: z.record(z.unknown()).optional()
}),
  meta: z.object({
  patch_properties: z.object({
  append: z.record(z.unknown()).optional(),
  unappend: z.record(z.unknown()).optional(),
  unset: z.union([z.string(), z.array(z.string())]).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [{"name":"additional-fields[profile]","in":"query","required":false}],
    hasBody: true,
  },
  {
    name: "merge_profiles",
    description: "[POST] Merge Profiles",
    method: "POST",
    pathTemplate: "/api/profile-merge",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("profile-merge"),
  id: z.string(),
  relationships: z.object({
  profiles: z.object({
  data: z.array(z.object({
  type: z.literal("profile"),
  id: z.string()
})).optional()
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "bulk_subscribe_profiles",
    description: "[POST] Bulk Subscribe Profiles",
    method: "POST",
    pathTemplate: "/api/profile-subscription-bulk-create-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("profile-subscription-bulk-create-job"),
  attributes: z.object({
  custom_source: z.string().optional(),
  profiles: z.object({
  data: z.array(z.object({
  type: z.literal("profile"),
  id: z.string().optional(),
  attributes: z.object({
  email: z.unknown().optional(),
  phone_number: z.unknown().optional(),
  subscriptions: z.unknown(),
  age_gated_date_of_birth: z.unknown().optional()
})
}))
}),
  historical_import: z.boolean().optional()
}),
  relationships: z.object({
  list: z.object({
  data: z.object({
  type: z.literal("list"),
  id: z.string()
}).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "bulk_unsubscribe_profiles",
    description: "[POST] Bulk Unsubscribe Profiles",
    method: "POST",
    pathTemplate: "/api/profile-subscription-bulk-delete-jobs",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("profile-subscription-bulk-delete-job"),
  attributes: z.object({
  profiles: z.object({
  data: z.array(z.object({
  type: z.literal("profile"),
  attributes: z.object({
  email: z.unknown().optional(),
  phone_number: z.unknown().optional(),
  subscriptions: z.unknown()
})
}))
})
}),
  relationships: z.object({
  list: z.object({
  data: z.object({
  type: z.literal("list"),
  id: z.string()
}).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_push_tokens_for_profile",
    description: "[GET] Get Push Tokens for Profile",
    method: "GET",
    pathTemplate: "/api/profiles/{id}/push-tokens",
    inputSchema: z.object({
    "id": z.string(),
    "fields[push-token]": z.array(z.enum(["created", "token", "enablement_status", "platform", "vendor", "background", "recorded_date", "metadata", "metadata.device_id", "metadata.klaviyo_sdk", "metadata.sdk_version", "metadata.device_model", "metadata.os_name", "metadata.os_version", "metadata.manufacturer", "metadata.app_name", "metadata.app_version", "metadata.app_build", "metadata.app_id", "metadata.environment"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[push-token]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_push_token_ids_for_profile",
    description: "[GET] Get Push Token IDs for Profile",
    method: "GET",
    pathTemplate: "/api/profiles/{id}/relationships/push-tokens",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_lists_for_profile",
    description: "[GET] Get Lists for Profile",
    method: "GET",
    pathTemplate: "/api/profiles/{id}/lists",
    inputSchema: z.object({
    "id": z.string(),
    "fields[list]": z.array(z.enum(["name", "created", "updated", "opt_in_process"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[list]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_list_ids_for_profile",
    description: "[GET] Get List IDs for Profile",
    method: "GET",
    pathTemplate: "/api/profiles/{id}/relationships/lists",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_segments_for_profile",
    description: "[GET] Get Segments for Profile",
    method: "GET",
    pathTemplate: "/api/profiles/{id}/segments",
    inputSchema: z.object({
    "id": z.string(),
    "fields[segment]": z.array(z.enum(["name", "definition", "definition.condition_groups", "created", "updated", "is_active", "is_processing", "is_starred"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[segment]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_segment_ids_for_profile",
    description: "[GET] Get Segment IDs for Profile",
    method: "GET",
    pathTemplate: "/api/profiles/{id}/relationships/segments",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_list_for_bulk_import_profiles_job",
    description: "[GET] Get List for Bulk Import Profiles Job",
    method: "GET",
    pathTemplate: "/api/profile-bulk-import-jobs/{id}/lists",
    inputSchema: z.object({
    "id": z.string(),
    "fields[list]": z.array(z.enum(["name", "created", "updated", "opt_in_process"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[list]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_list_ids_for_bulk_import_profiles_job",
    description: "[GET] Get List IDs for Bulk Import Profiles Job",
    method: "GET",
    pathTemplate: "/api/profile-bulk-import-jobs/{id}/relationships/lists",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_profiles_for_bulk_import_profiles_job",
    description: "[GET] Get Profiles for Bulk Import Profiles Job",
    method: "GET",
    pathTemplate: "/api/profile-bulk-import-jobs/{id}/profiles",
    inputSchema: z.object({
    "id": z.string(),
    "additional-fields[profile]": z.array(z.enum(["subscriptions", "predictive_analytics"])).describe("Request additional fields not included by default in the response. Supported values: 'subscriptions', 'predictive_analytics'").optional(),
    "fields[profile]": z.array(z.enum(["email", "phone_number", "external_id", "first_name", "last_name", "organization", "locale", "title", "image", "created", "updated", "last_event_date", "location", "location.address1", "location.address2", "location.city", "location.country", "location.latitude", "location.longitude", "location.region", "location.zip", "location.timezone", "location.ip", "properties", "subscriptions", "subscriptions.email", "subscriptions.email.marketing", "subscriptions.email.marketing.can_receive_email_marketing", "subscriptions.email.marketing.consent", "subscriptions.email.marketing.consent_timestamp", "subscriptions.email.marketing.last_updated", "subscriptions.email.marketing.method", "subscriptions.email.marketing.method_detail", "subscriptions.email.marketing.custom_method_detail", "subscriptions.email.marketing.double_optin", "subscriptions.email.marketing.suppression", "subscriptions.email.marketing.list_suppressions", "subscriptions.sms", "subscriptions.sms.marketing", "subscriptions.sms.marketing.can_receive_sms_marketing", "subscriptions.sms.marketing.consent", "subscriptions.sms.marketing.consent_timestamp", "subscriptions.sms.marketing.method", "subscriptions.sms.marketing.method_detail", "subscriptions.sms.marketing.last_updated", "subscriptions.sms.transactional", "subscriptions.sms.transactional.can_receive_sms_transactional", "subscriptions.sms.transactional.consent", "subscriptions.sms.transactional.consent_timestamp", "subscriptions.sms.transactional.method", "subscriptions.sms.transactional.method_detail", "subscriptions.sms.transactional.last_updated", "subscriptions.mobile_push", "subscriptions.mobile_push.marketing", "subscriptions.mobile_push.marketing.can_receive_push_marketing", "subscriptions.mobile_push.marketing.consent", "subscriptions.mobile_push.marketing.consent_timestamp", "subscriptions.whatsapp", "subscriptions.whatsapp.marketing", "subscriptions.whatsapp.marketing.consent", "subscriptions.whatsapp.marketing.consent_timestamp", "subscriptions.whatsapp.marketing.last_updated", "subscriptions.whatsapp.marketing.created_timestamp", "subscriptions.whatsapp.marketing.metadata", "subscriptions.whatsapp.marketing.can_receive", "subscriptions.whatsapp.marketing.valid_until", "subscriptions.whatsapp.marketing.phone_number", "subscriptions.whatsapp.transactional", "subscriptions.whatsapp.transactional.consent", "subscriptions.whatsapp.transactional.consent_timestamp", "subscriptions.whatsapp.transactional.last_updated", "subscriptions.whatsapp.transactional.created_timestamp", "subscriptions.whatsapp.transactional.metadata", "subscriptions.whatsapp.transactional.can_receive", "subscriptions.whatsapp.transactional.valid_until", "subscriptions.whatsapp.transactional.phone_number", "subscriptions.whatsapp.conversational", "subscriptions.whatsapp.conversational.consent", "subscriptions.whatsapp.conversational.consent_timestamp", "subscriptions.whatsapp.conversational.last_updated", "subscriptions.whatsapp.conversational.created_timestamp", "subscriptions.whatsapp.conversational.metadata", "subscriptions.whatsapp.conversational.can_receive", "subscriptions.whatsapp.conversational.valid_until", "subscriptions.whatsapp.conversational.phone_number", "predictive_analytics", "predictive_analytics.historic_clv", "predictive_analytics.predicted_clv", "predictive_analytics.total_clv", "predictive_analytics.historic_number_of_orders", "predictive_analytics.predicted_number_of_orders", "predictive_analytics.average_days_between_orders", "predictive_analytics.average_order_value", "predictive_analytics.churn_probability", "predictive_analytics.expected_date_of_next_order", "predictive_analytics.ranked_channel_affinity"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"additional-fields[profile]","in":"query","required":false},{"name":"fields[profile]","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_profile_ids_for_bulk_import_profiles_job",
    description: "[GET] Get Profile IDs for Bulk Import Profiles Job",
    method: "GET",
    pathTemplate: "/api/profile-bulk-import-jobs/{id}/relationships/profiles",
    inputSchema: z.object({
    "id": z.string(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_errors_for_bulk_import_profiles_job",
    description: "[GET] Get Errors for Bulk Import Profiles Job",
    method: "GET",
    pathTemplate: "/api/profile-bulk-import-jobs/{id}/import-errors",
    inputSchema: z.object({
    "id": z.string(),
    "fields[import-error]": z.array(z.enum(["code", "title", "detail", "source", "source.pointer", "original_payload"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[import-error]","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_profile_for_push_token",
    description: "[GET] Get Profile for Push Token",
    method: "GET",
    pathTemplate: "/api/push-tokens/{id}/profile",
    inputSchema: z.object({
    "id": z.string().describe("The value of the push token"),
    "additional-fields[profile]": z.array(z.enum(["subscriptions", "predictive_analytics"])).describe("Request additional fields not included by default in the response. Supported values: 'subscriptions', 'predictive_analytics'").optional(),
    "fields[profile]": z.array(z.enum(["email", "phone_number", "external_id", "first_name", "last_name", "organization", "locale", "title", "image", "created", "updated", "last_event_date", "location", "location.address1", "location.address2", "location.city", "location.country", "location.latitude", "location.longitude", "location.region", "location.zip", "location.timezone", "location.ip", "properties", "subscriptions", "subscriptions.email", "subscriptions.email.marketing", "subscriptions.email.marketing.can_receive_email_marketing", "subscriptions.email.marketing.consent", "subscriptions.email.marketing.consent_timestamp", "subscriptions.email.marketing.last_updated", "subscriptions.email.marketing.method", "subscriptions.email.marketing.method_detail", "subscriptions.email.marketing.custom_method_detail", "subscriptions.email.marketing.double_optin", "subscriptions.email.marketing.suppression", "subscriptions.email.marketing.list_suppressions", "subscriptions.sms", "subscriptions.sms.marketing", "subscriptions.sms.marketing.can_receive_sms_marketing", "subscriptions.sms.marketing.consent", "subscriptions.sms.marketing.consent_timestamp", "subscriptions.sms.marketing.method", "subscriptions.sms.marketing.method_detail", "subscriptions.sms.marketing.last_updated", "subscriptions.sms.transactional", "subscriptions.sms.transactional.can_receive_sms_transactional", "subscriptions.sms.transactional.consent", "subscriptions.sms.transactional.consent_timestamp", "subscriptions.sms.transactional.method", "subscriptions.sms.transactional.method_detail", "subscriptions.sms.transactional.last_updated", "subscriptions.mobile_push", "subscriptions.mobile_push.marketing", "subscriptions.mobile_push.marketing.can_receive_push_marketing", "subscriptions.mobile_push.marketing.consent", "subscriptions.mobile_push.marketing.consent_timestamp", "subscriptions.whatsapp", "subscriptions.whatsapp.marketing", "subscriptions.whatsapp.marketing.consent", "subscriptions.whatsapp.marketing.consent_timestamp", "subscriptions.whatsapp.marketing.last_updated", "subscriptions.whatsapp.marketing.created_timestamp", "subscriptions.whatsapp.marketing.metadata", "subscriptions.whatsapp.marketing.can_receive", "subscriptions.whatsapp.marketing.valid_until", "subscriptions.whatsapp.marketing.phone_number", "subscriptions.whatsapp.transactional", "subscriptions.whatsapp.transactional.consent", "subscriptions.whatsapp.transactional.consent_timestamp", "subscriptions.whatsapp.transactional.last_updated", "subscriptions.whatsapp.transactional.created_timestamp", "subscriptions.whatsapp.transactional.metadata", "subscriptions.whatsapp.transactional.can_receive", "subscriptions.whatsapp.transactional.valid_until", "subscriptions.whatsapp.transactional.phone_number", "subscriptions.whatsapp.conversational", "subscriptions.whatsapp.conversational.consent", "subscriptions.whatsapp.conversational.consent_timestamp", "subscriptions.whatsapp.conversational.last_updated", "subscriptions.whatsapp.conversational.created_timestamp", "subscriptions.whatsapp.conversational.metadata", "subscriptions.whatsapp.conversational.can_receive", "subscriptions.whatsapp.conversational.valid_until", "subscriptions.whatsapp.conversational.phone_number", "predictive_analytics", "predictive_analytics.historic_clv", "predictive_analytics.predicted_clv", "predictive_analytics.total_clv", "predictive_analytics.historic_number_of_orders", "predictive_analytics.predicted_number_of_orders", "predictive_analytics.average_days_between_orders", "predictive_analytics.average_order_value", "predictive_analytics.churn_probability", "predictive_analytics.expected_date_of_next_order", "predictive_analytics.ranked_channel_affinity"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"additional-fields[profile]","in":"query","required":false},{"name":"fields[profile]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_profile_id_for_push_token",
    description: "[GET] Get Profile ID for Push Token",
    method: "GET",
    pathTemplate: "/api/push-tokens/{id}/relationships/profile",
    inputSchema: z.object({
    "id": z.string().describe("The value of the push token")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "query_campaign_values",
    description: "[POST] Query Campaign Values",
    method: "POST",
    pathTemplate: "/api/campaign-values-reports",
    inputSchema: z.object({
    "page_cursor": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "body": z.object({
  data: z.object({
  type: z.literal("campaign-values-report"),
  attributes: z.object({
  statistics: z.array(z.enum(["average_order_value", "bounce_rate", "bounced", "bounced_or_failed", "bounced_or_failed_rate", "click_rate", "click_to_open_rate", "clicks", "clicks_unique", "conversion_rate", "conversion_uniques", "conversion_value", "conversions", "delivered", "delivery_rate", "failed", "failed_rate", "message_segment_count_sum", "open_rate", "opens", "opens_unique", "recipients", "revenue_per_recipient", "spam_complaint_rate", "spam_complaints", "text_message_credit_usage_amount", "text_message_roi", "text_message_spend", "unsubscribe_rate", "unsubscribe_uniques", "unsubscribes"])),
  timeframe: z.union([z.object({
  key: z.enum(["last_12_months", "last_30_days", "last_365_days", "last_3_months", "last_7_days", "last_90_days", "last_month", "last_week", "last_year", "this_month", "this_week", "this_year", "today", "yesterday"])
}), z.object({
  start: z.string(),
  end: z.string()
})]),
  conversion_metric_id: z.string(),
  group_by: z.array(z.enum(["campaign_id", "campaign_message_id", "campaign_message_name", "group", "group_name", "send_channel", "tag_id", "tag_name", "text_message_format", "variation", "variation_name"])).optional(),
  filter: z.string().optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"page_cursor","in":"query","required":false}],
    hasBody: true,
  },
  {
    name: "query_flow_values",
    description: "[POST] Query Flow Values",
    method: "POST",
    pathTemplate: "/api/flow-values-reports",
    inputSchema: z.object({
    "page_cursor": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "body": z.object({
  data: z.object({
  type: z.literal("flow-values-report"),
  attributes: z.object({
  statistics: z.array(z.enum(["average_order_value", "bounce_rate", "bounced", "bounced_or_failed", "bounced_or_failed_rate", "click_rate", "click_to_open_rate", "clicks", "clicks_unique", "conversion_rate", "conversion_uniques", "conversion_value", "conversions", "delivered", "delivery_rate", "failed", "failed_rate", "message_segment_count_sum", "open_rate", "opens", "opens_unique", "recipients", "revenue_per_recipient", "spam_complaint_rate", "spam_complaints", "text_message_credit_usage_amount", "text_message_roi", "text_message_spend", "unsubscribe_rate", "unsubscribe_uniques", "unsubscribes"])),
  timeframe: z.union([z.object({
  key: z.enum(["last_12_months", "last_30_days", "last_365_days", "last_3_months", "last_7_days", "last_90_days", "last_month", "last_week", "last_year", "this_month", "this_week", "this_year", "today", "yesterday"])
}), z.object({
  start: z.string(),
  end: z.string()
})]),
  conversion_metric_id: z.string(),
  group_by: z.array(z.enum(["flow_id", "flow_message_id", "flow_message_name", "flow_name", "send_channel", "tag_id", "tag_name", "text_message_format", "variation", "variation_name"])).optional(),
  filter: z.string().optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"page_cursor","in":"query","required":false}],
    hasBody: true,
  },
  {
    name: "query_flow_series",
    description: "[POST] Query Flow Series",
    method: "POST",
    pathTemplate: "/api/flow-series-reports",
    inputSchema: z.object({
    "page_cursor": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "body": z.object({
  data: z.object({
  type: z.literal("flow-series-report"),
  attributes: z.object({
  statistics: z.array(z.enum(["average_order_value", "bounce_rate", "bounced", "bounced_or_failed", "bounced_or_failed_rate", "click_rate", "click_to_open_rate", "clicks", "clicks_unique", "conversion_rate", "conversion_uniques", "conversion_value", "conversions", "delivered", "delivery_rate", "failed", "failed_rate", "message_segment_count_sum", "open_rate", "opens", "opens_unique", "recipients", "revenue_per_recipient", "spam_complaint_rate", "spam_complaints", "text_message_credit_usage_amount", "text_message_roi", "text_message_spend", "unsubscribe_rate", "unsubscribe_uniques", "unsubscribes"])),
  timeframe: z.union([z.object({
  key: z.enum(["last_12_months", "last_30_days", "last_365_days", "last_3_months", "last_7_days", "last_90_days", "last_month", "last_week", "last_year", "this_month", "this_week", "this_year", "today", "yesterday"])
}), z.object({
  start: z.string(),
  end: z.string()
})]),
  interval: z.enum(["daily", "hourly", "monthly", "weekly"]),
  conversion_metric_id: z.string(),
  group_by: z.array(z.enum(["flow_id", "flow_message_id", "flow_message_name", "flow_name", "send_channel", "tag_id", "tag_name", "text_message_format", "variation", "variation_name"])).optional(),
  filter: z.string().optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"page_cursor","in":"query","required":false}],
    hasBody: true,
  },
  {
    name: "query_form_values",
    description: "[POST] Query Form Values",
    method: "POST",
    pathTemplate: "/api/form-values-reports",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("form-values-report"),
  attributes: z.object({
  statistics: z.array(z.enum(["closed_form", "closed_form_uniques", "qualified_form", "qualified_form_uniques", "submit_rate", "submits", "submitted_form_step", "submitted_form_step_uniques", "viewed_form", "viewed_form_step", "viewed_form_step_uniques", "viewed_form_uniques"])),
  timeframe: z.union([z.object({
  key: z.enum(["last_12_months", "last_30_days", "last_365_days", "last_3_months", "last_7_days", "last_90_days", "last_month", "last_week", "last_year", "this_month", "this_week", "this_year", "today", "yesterday"])
}), z.object({
  start: z.string(),
  end: z.string()
})]),
  group_by: z.array(z.enum(["form_id", "form_version_id"])).optional(),
  filter: z.string().optional()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "query_form_series",
    description: "[POST] Query Form Series",
    method: "POST",
    pathTemplate: "/api/form-series-reports",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("form-series-report"),
  attributes: z.object({
  statistics: z.array(z.enum(["closed_form", "closed_form_uniques", "qualified_form", "qualified_form_uniques", "submit_rate", "submits", "submitted_form_step", "submitted_form_step_uniques", "viewed_form", "viewed_form_step", "viewed_form_step_uniques", "viewed_form_uniques"])),
  timeframe: z.union([z.object({
  key: z.enum(["last_12_months", "last_30_days", "last_365_days", "last_3_months", "last_7_days", "last_90_days", "last_month", "last_week", "last_year", "this_month", "this_week", "this_year", "today", "yesterday"])
}), z.object({
  start: z.string(),
  end: z.string()
})]),
  interval: z.enum(["daily", "hourly", "monthly", "weekly"]),
  group_by: z.array(z.enum(["form_id", "form_version_id"])).optional(),
  filter: z.string().optional()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "query_segment_values",
    description: "[POST] Query Segment Values",
    method: "POST",
    pathTemplate: "/api/segment-values-reports",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("segment-values-report"),
  attributes: z.object({
  statistics: z.array(z.enum(["members_added", "members_removed", "net_members_changed", "total_members"])),
  timeframe: z.union([z.object({
  key: z.enum(["last_12_months", "last_30_days", "last_365_days", "last_3_months", "last_7_days", "last_90_days", "last_month", "last_week", "last_year", "this_month", "this_week", "this_year", "today", "yesterday"])
}), z.object({
  start: z.string(),
  end: z.string()
})]),
  filter: z.string().optional()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "query_segment_series",
    description: "[POST] Query Segment Series",
    method: "POST",
    pathTemplate: "/api/segment-series-reports",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("segment-series-report"),
  attributes: z.object({
  statistics: z.array(z.enum(["members_added", "members_removed", "net_members_changed", "total_members"])),
  timeframe: z.union([z.object({
  key: z.enum(["last_12_months", "last_30_days", "last_365_days", "last_3_months", "last_7_days", "last_90_days", "last_month", "last_week", "last_year", "this_month", "this_week", "this_year", "today", "yesterday"])
}), z.object({
  start: z.string(),
  end: z.string()
})]),
  interval: z.enum(["daily", "hourly", "monthly", "weekly"]),
  filter: z.string().optional()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_reviews",
    description: "[GET] Get Reviews",
    method: "GET",
    pathTemplate: "/api/reviews",
    inputSchema: z.object({
    "fields[event]": z.array(z.enum(["timestamp", "event_properties", "datetime", "uuid"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[review]": z.array(z.enum(["email", "status", "status.value", "status.rejection_reason", "status.rejection_reason.reason", "status.rejection_reason.status_explanation", "verified", "review_type", "created", "updated", "images", "product", "product.url", "product.name", "product.image_url", "product.external_id", "rating", "author", "content", "title", "smart_quote", "public_reply", "public_reply.content", "public_reply.author", "public_reply.updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`created`: `greater-or-equal`, `less-or-equal`<br>`").optional(),
    "include": z.array(z.literal("events")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional(),
    "sort": z.enum(["created", "-created", "rating", "-rating", "updated", "-updated"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[event]","in":"query","required":false},{"name":"fields[review]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"include","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_review",
    description: "[GET] Get Review",
    method: "GET",
    pathTemplate: "/api/reviews/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the review"),
    "fields[event]": z.array(z.enum(["timestamp", "event_properties", "datetime", "uuid"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[review]": z.array(z.enum(["email", "status", "status.value", "status.rejection_reason", "status.rejection_reason.reason", "status.rejection_reason.status_explanation", "verified", "review_type", "created", "updated", "images", "product", "product.url", "product.name", "product.image_url", "product.external_id", "rating", "author", "content", "title", "smart_quote", "public_reply", "public_reply.content", "public_reply.author", "public_reply.updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("events")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[event]","in":"query","required":false},{"name":"fields[review]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_review",
    description: "[PATCH] Update Review",
    method: "PATCH",
    pathTemplate: "/api/reviews/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The id of the review (review ID)."),
    "body": z.object({
  data: z.object({
  type: z.literal("review"),
  id: z.string(),
  attributes: z.object({
  status: z.union([z.object({
  value: z.literal("rejected"),
  rejection_reason: z.union([z.object({
  reason: z.unknown(),
  status_explanation: z.unknown().optional()
}), z.object({
  reason: z.unknown()
}), z.object({
  reason: z.unknown()
}), z.object({
  reason: z.unknown()
}), z.object({
  reason: z.unknown()
}), z.object({
  reason: z.unknown()
})])
}), z.object({
  value: z.literal("featured")
}), z.object({
  value: z.literal("published")
}), z.object({
  value: z.literal("unpublished")
}), z.object({
  value: z.literal("pending")
})]).optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "get_segments",
    description: "[GET] Get Segments",
    method: "GET",
    pathTemplate: "/api/segments",
    inputSchema: z.object({
    "fields[flow]": z.array(z.enum(["name", "status", "archived", "created", "updated", "trigger_type"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[segment]": z.array(z.enum(["name", "definition", "definition.condition_groups", "created", "updated", "is_active", "is_processing", "is_starred"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`name`: `any`, `equals`<br>`id`: `any`, `equals`<br").optional(),
    "include": z.array(z.enum(["flow-triggers", "tags"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created", "-created", "id", "-id", "name", "-name", "updated", "-updated"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[flow]","in":"query","required":false},{"name":"fields[segment]","in":"query","required":false},{"name":"fields[tag]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"include","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_segment",
    description: "[POST] Create Segment",
    method: "POST",
    pathTemplate: "/api/segments",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("segment"),
  attributes: z.object({
  name: z.string(),
  definition: z.object({
  condition_groups: z.array(z.object({
  conditions: z.array(z.unknown())
}))
}),
  is_starred: z.boolean().optional()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_segment",
    description: "[GET] Get Segment",
    method: "GET",
    pathTemplate: "/api/segments/{id}",
    inputSchema: z.object({
    "id": z.string(),
    "additional-fields[segment]": z.array(z.literal("profile_count")).describe("Request additional fields not included by default in the response. Supported values: 'profile_count'").optional(),
    "fields[flow]": z.array(z.enum(["name", "status", "archived", "created", "updated", "trigger_type"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[segment]": z.array(z.enum(["name", "definition", "definition.condition_groups", "created", "updated", "is_active", "is_processing", "is_starred", "profile_count"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.enum(["flow-triggers", "tags"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"additional-fields[segment]","in":"query","required":false},{"name":"fields[flow]","in":"query","required":false},{"name":"fields[segment]","in":"query","required":false},{"name":"fields[tag]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_segment",
    description: "[PATCH] Update Segment",
    method: "PATCH",
    pathTemplate: "/api/segments/{id}",
    inputSchema: z.object({
    "id": z.string(),
    "body": z.object({
  data: z.object({
  type: z.literal("segment"),
  id: z.string(),
  attributes: z.object({
  definition: z.object({
  condition_groups: z.array(z.object({
  conditions: z.array(z.unknown())
}))
}).optional(),
  name: z.string().optional(),
  is_starred: z.boolean().optional(),
  is_active: z.boolean().optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_segment",
    description: "[DELETE] Delete Segment",
    method: "DELETE",
    pathTemplate: "/api/segments/{id}",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_tags_for_segment",
    description: "[GET] Get Tags for Segment",
    method: "GET",
    pathTemplate: "/api/segments/{id}/tags",
    inputSchema: z.object({
    "id": z.string(),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[tag]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_tag_ids_for_segment",
    description: "[GET] Get Tag IDs for Segment",
    method: "GET",
    pathTemplate: "/api/segments/{id}/relationships/tags",
    inputSchema: z.object({
    "id": z.string()
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_profiles_for_segment",
    description: "[GET] Get Profiles for Segment",
    method: "GET",
    pathTemplate: "/api/segments/{id}/profiles",
    inputSchema: z.object({
    "id": z.string().describe("Primary key that uniquely identifies this segment. Generated by Klaviyo."),
    "additional-fields[profile]": z.array(z.enum(["subscriptions", "predictive_analytics"])).describe("Request additional fields not included by default in the response. Supported values: 'subscriptions', 'predictive_analytics'").optional(),
    "fields[profile]": z.array(z.enum(["email", "phone_number", "external_id", "first_name", "last_name", "organization", "locale", "title", "image", "created", "updated", "last_event_date", "location", "location.address1", "location.address2", "location.city", "location.country", "location.latitude", "location.longitude", "location.region", "location.zip", "location.timezone", "location.ip", "properties", "joined_group_at", "subscriptions", "subscriptions.email", "subscriptions.email.marketing", "subscriptions.email.marketing.can_receive_email_marketing", "subscriptions.email.marketing.consent", "subscriptions.email.marketing.consent_timestamp", "subscriptions.email.marketing.last_updated", "subscriptions.email.marketing.method", "subscriptions.email.marketing.method_detail", "subscriptions.email.marketing.custom_method_detail", "subscriptions.email.marketing.double_optin", "subscriptions.email.marketing.suppression", "subscriptions.email.marketing.list_suppressions", "subscriptions.sms", "subscriptions.sms.marketing", "subscriptions.sms.marketing.can_receive_sms_marketing", "subscriptions.sms.marketing.consent", "subscriptions.sms.marketing.consent_timestamp", "subscriptions.sms.marketing.method", "subscriptions.sms.marketing.method_detail", "subscriptions.sms.marketing.last_updated", "subscriptions.sms.transactional", "subscriptions.sms.transactional.can_receive_sms_transactional", "subscriptions.sms.transactional.consent", "subscriptions.sms.transactional.consent_timestamp", "subscriptions.sms.transactional.method", "subscriptions.sms.transactional.method_detail", "subscriptions.sms.transactional.last_updated", "subscriptions.mobile_push", "subscriptions.mobile_push.marketing", "subscriptions.mobile_push.marketing.can_receive_push_marketing", "subscriptions.mobile_push.marketing.consent", "subscriptions.mobile_push.marketing.consent_timestamp", "subscriptions.whatsapp", "subscriptions.whatsapp.marketing", "subscriptions.whatsapp.marketing.consent", "subscriptions.whatsapp.marketing.consent_timestamp", "subscriptions.whatsapp.marketing.last_updated", "subscriptions.whatsapp.marketing.created_timestamp", "subscriptions.whatsapp.marketing.metadata", "subscriptions.whatsapp.marketing.can_receive", "subscriptions.whatsapp.marketing.valid_until", "subscriptions.whatsapp.marketing.phone_number", "subscriptions.whatsapp.transactional", "subscriptions.whatsapp.transactional.consent", "subscriptions.whatsapp.transactional.consent_timestamp", "subscriptions.whatsapp.transactional.last_updated", "subscriptions.whatsapp.transactional.created_timestamp", "subscriptions.whatsapp.transactional.metadata", "subscriptions.whatsapp.transactional.can_receive", "subscriptions.whatsapp.transactional.valid_until", "subscriptions.whatsapp.transactional.phone_number", "subscriptions.whatsapp.conversational", "subscriptions.whatsapp.conversational.consent", "subscriptions.whatsapp.conversational.consent_timestamp", "subscriptions.whatsapp.conversational.last_updated", "subscriptions.whatsapp.conversational.created_timestamp", "subscriptions.whatsapp.conversational.metadata", "subscriptions.whatsapp.conversational.can_receive", "subscriptions.whatsapp.conversational.valid_until", "subscriptions.whatsapp.conversational.phone_number", "predictive_analytics", "predictive_analytics.historic_clv", "predictive_analytics.predicted_clv", "predictive_analytics.total_clv", "predictive_analytics.historic_number_of_orders", "predictive_analytics.predicted_number_of_orders", "predictive_analytics.average_days_between_orders", "predictive_analytics.average_order_value", "predictive_analytics.churn_probability", "predictive_analytics.expected_date_of_next_order", "predictive_analytics.ranked_channel_affinity"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`profile_id`: `any`, `equals`<br>`email`: `any`, `e").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional(),
    "sort": z.enum(["joined_group_at", "-joined_group_at"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"additional-fields[profile]","in":"query","required":false},{"name":"fields[profile]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_profile_ids_for_segment",
    description: "[GET] Get Profile IDs for Segment",
    method: "GET",
    pathTemplate: "/api/segments/{id}/relationships/profiles",
    inputSchema: z.object({
    "id": z.string().describe("Primary key that uniquely identifies this segment. Generated by Klaviyo."),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`profile_id`: `any`, `equals`<br>`email`: `any`, `e").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional(),
    "sort": z.enum(["joined_group_at", "-joined_group_at"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_flows_triggered_by_segment",
    description: "[GET] Get Flows Triggered by Segment",
    method: "GET",
    pathTemplate: "/api/segments/{id}/flow-triggers",
    inputSchema: z.object({
    "id": z.string().describe("Primary key that uniquely identifies this segment. Generated by Klaviyo."),
    "fields[flow]": z.array(z.enum(["name", "status", "archived", "created", "updated", "trigger_type"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[flow]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_ids_for_flows_triggered_by_segment",
    description: "[GET] Get IDs for Flows Triggered by Segment",
    method: "GET",
    pathTemplate: "/api/segments/{id}/relationships/flow-triggers",
    inputSchema: z.object({
    "id": z.string().describe("Primary key that uniquely identifies this segment. Generated by Klaviyo.")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_tags",
    description: "[GET] Get Tags",
    method: "GET",
    pathTemplate: "/api/tags",
    inputSchema: z.object({
    "fields[tag-group]": z.array(z.enum(["name", "exclusive", "default"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`name`: `contains`, `ends-with`, `equals`, `starts-").optional(),
    "include": z.array(z.literal("tag-group")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["id", "-id", "name", "-name"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[tag-group]","in":"query","required":false},{"name":"fields[tag]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"include","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_tag",
    description: "[POST] Create Tag",
    method: "POST",
    pathTemplate: "/api/tags",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("tag"),
  attributes: z.object({
  name: z.string()
}),
  relationships: z.object({
  "tag-group": z.object({
  data: z.object({
  type: z.literal("tag-group"),
  id: z.string()
}).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_tag",
    description: "[GET] Get Tag",
    method: "GET",
    pathTemplate: "/api/tags/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID"),
    "fields[tag-group]": z.array(z.enum(["name", "exclusive", "default"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("tag-group")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[tag-group]","in":"query","required":false},{"name":"fields[tag]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_tag",
    description: "[PATCH] Update Tag",
    method: "PATCH",
    pathTemplate: "/api/tags/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID"),
    "body": z.object({
  data: z.object({
  type: z.literal("tag"),
  id: z.string(),
  attributes: z.object({
  name: z.string()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_tag",
    description: "[DELETE] Delete Tag",
    method: "DELETE",
    pathTemplate: "/api/tags/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_tag_groups",
    description: "[GET] Get Tag Groups",
    method: "GET",
    pathTemplate: "/api/tag-groups",
    inputSchema: z.object({
    "fields[tag-group]": z.array(z.enum(["name", "exclusive", "default"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`name`: `contains`, `ends-with`, `equals`, `starts-").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["id", "-id", "name", "-name"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[tag-group]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_tag_group",
    description: "[POST] Create Tag Group",
    method: "POST",
    pathTemplate: "/api/tag-groups",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("tag-group"),
  attributes: z.object({
  name: z.string(),
  exclusive: z.boolean().optional()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_tag_group",
    description: "[GET] Get Tag Group",
    method: "GET",
    pathTemplate: "/api/tag-groups/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The Tag Group ID"),
    "fields[tag-group]": z.array(z.enum(["name", "exclusive", "default"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[tag-group]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_tag_group",
    description: "[PATCH] Update Tag Group",
    method: "PATCH",
    pathTemplate: "/api/tag-groups/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The Tag Group ID"),
    "body": z.object({
  data: z.object({
  type: z.literal("tag-group"),
  id: z.string(),
  attributes: z.object({
  name: z.string(),
  return_fields: z.array(z.string()).optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_tag_group",
    description: "[DELETE] Delete Tag Group",
    method: "DELETE",
    pathTemplate: "/api/tag-groups/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The Tag Group ID")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_flow_ids_for_tag",
    description: "[GET] Get Flow IDs for Tag",
    method: "GET",
    pathTemplate: "/api/tags/{id}/relationships/flows",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "tag_flows",
    description: "[POST] Tag Flows",
    method: "POST",
    pathTemplate: "/api/tags/{id}/relationships/flows",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID"),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("flow"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "remove_tag_from_flows",
    description: "[DELETE] Remove Tag from Flows",
    method: "DELETE",
    pathTemplate: "/api/tags/{id}/relationships/flows",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID"),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("flow"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "get_campaign_ids_for_tag",
    description: "[GET] Get Campaign IDs for Tag",
    method: "GET",
    pathTemplate: "/api/tags/{id}/relationships/campaigns",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "tag_campaigns",
    description: "[POST] Tag Campaigns",
    method: "POST",
    pathTemplate: "/api/tags/{id}/relationships/campaigns",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID"),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("campaign"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "remove_tag_from_campaigns",
    description: "[DELETE] Remove Tag from Campaigns",
    method: "DELETE",
    pathTemplate: "/api/tags/{id}/relationships/campaigns",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID"),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("campaign"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "get_list_ids_for_tag",
    description: "[GET] Get List IDs for Tag",
    method: "GET",
    pathTemplate: "/api/tags/{id}/relationships/lists",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "tag_lists",
    description: "[POST] Tag Lists",
    method: "POST",
    pathTemplate: "/api/tags/{id}/relationships/lists",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID"),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("list"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "remove_tag_from_lists",
    description: "[DELETE] Remove Tag from Lists",
    method: "DELETE",
    pathTemplate: "/api/tags/{id}/relationships/lists",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID"),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("list"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "get_segment_ids_for_tag",
    description: "[GET] Get Segment IDs for Tag",
    method: "GET",
    pathTemplate: "/api/tags/{id}/relationships/segments",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "tag_segments",
    description: "[POST] Tag Segments",
    method: "POST",
    pathTemplate: "/api/tags/{id}/relationships/segments",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID"),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("segment"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "remove_tag_from_segments",
    description: "[DELETE] Remove Tag from Segments",
    method: "DELETE",
    pathTemplate: "/api/tags/{id}/relationships/segments",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID"),
    "body": z.object({
  data: z.array(z.object({
  type: z.literal("segment"),
  id: z.string()
}))
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "get_tag_group_for_tag",
    description: "[GET] Get Tag Group for Tag",
    method: "GET",
    pathTemplate: "/api/tags/{id}/tag-group",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID"),
    "fields[tag-group]": z.array(z.enum(["name", "exclusive", "default"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[tag-group]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_tag_group_id_for_tag",
    description: "[GET] Get Tag Group ID for Tag",
    method: "GET",
    pathTemplate: "/api/tags/{id}/relationships/tag-group",
    inputSchema: z.object({
    "id": z.string().describe("The Tag ID")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_tags_for_tag_group",
    description: "[GET] Get Tags for Tag Group",
    method: "GET",
    pathTemplate: "/api/tag-groups/{id}/tags",
    inputSchema: z.object({
    "id": z.string().describe("The Tag Group ID"),
    "fields[tag]": z.array(z.literal("name")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[tag]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_tag_ids_for_tag_group",
    description: "[GET] Get Tag IDs for Tag Group",
    method: "GET",
    pathTemplate: "/api/tag-groups/{id}/relationships/tags",
    inputSchema: z.object({
    "id": z.string().describe("The Tag Group ID")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_templates",
    description: "[GET] Get Templates",
    method: "GET",
    pathTemplate: "/api/templates",
    inputSchema: z.object({
    "fields[template]": z.array(z.enum(["name", "editor_type", "html", "text", "amp", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`id`: `any`, `equals`<br>`name`: `any`, `contains`,").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "sort": z.enum(["created", "-created", "id", "-id", "name", "-name", "updated", "-updated"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[template]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_template",
    description: "[POST] Create Template",
    method: "POST",
    pathTemplate: "/api/templates",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("template"),
  attributes: z.object({
  name: z.string(),
  editor_type: z.string(),
  html: z.string().optional(),
  text: z.string().optional(),
  amp: z.string().optional()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_template",
    description: "[GET] Get Template",
    method: "GET",
    pathTemplate: "/api/templates/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of template"),
    "fields[template]": z.array(z.enum(["name", "editor_type", "html", "text", "amp", "created", "updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[template]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_template",
    description: "[PATCH] Update Template",
    method: "PATCH",
    pathTemplate: "/api/templates/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of template"),
    "body": z.object({
  data: z.object({
  type: z.literal("template"),
  id: z.string(),
  attributes: z.object({
  name: z.string().optional(),
  html: z.string().optional(),
  text: z.string().optional(),
  amp: z.string().optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_template",
    description: "[DELETE] Delete Template",
    method: "DELETE",
    pathTemplate: "/api/templates/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of template")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_all_universal_content",
    description: "[GET] Get All Universal Content",
    method: "GET",
    pathTemplate: "/api/template-universal-content",
    inputSchema: z.object({
    "fields[template-universal-content]": z.array(z.enum(["name", "definition", "definition.content_type", "definition.type", "definition.data", "definition.data.content", "definition.data.display_options", "definition.data.display_options.show_on", "definition.data.display_options.visible_check", "definition.data.display_options.content_repeat", "definition.data.display_options.content_repeat.repeat_for", "definition.data.display_options.content_repeat.item_alias", "definition.data.styles", "definition.data.styles.background_color", "definition.data.styles.block_background_color", "definition.data.styles.block_border_color", "definition.data.styles.block_border_style", "definition.data.styles.block_border_width", "definition.data.styles.block_padding_bottom", "definition.data.styles.block_padding_left", "definition.data.styles.block_padding_right", "definition.data.styles.block_padding_top", "definition.data.styles.color", "definition.data.styles.extra_css_class", "definition.data.styles.font_family", "definition.data.styles.font_size", "definition.data.styles.font_style", "definition.data.styles.font_weight", "definition.data.styles.inner_padding_bottom", "definition.data.styles.inner_padding_left", "definition.data.styles.inner_padding_right", "definition.data.styles.inner_padding_top", "definition.data.styles.letter_spacing", "definition.data.styles.line_height", "definition.data.styles.mobile_stretch_content", "definition.data.styles.text_align", "definition.data.styles.text_decoration", "definition.data.styles.text_table_layout", "created", "updated", "screenshot_status", "screenshot_url"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`id`: `any`, `equals`<br>`name`: `any`, `equals`<br").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional(),
    "sort": z.enum(["created", "-created", "id", "-id", "name", "-name", "updated", "-updated"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[template-universal-content]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_universal_content",
    description: "[POST] Create Universal Content",
    method: "POST",
    pathTemplate: "/api/template-universal-content",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("template-universal-content"),
  attributes: z.object({
  name: z.string(),
  definition: z.union([z.object({
  content_type: z.literal("block"),
  type: z.literal("button"),
  data: z.unknown()
}), z.object({
  content_type: z.literal("block"),
  type: z.literal("drop_shadow"),
  data: z.unknown()
}), z.object({
  content_type: z.literal("block"),
  type: z.literal("horizontal_rule"),
  data: z.unknown()
}), z.object({
  content_type: z.literal("block"),
  type: z.literal("html"),
  data: z.object({
  content: z.string(),
  display_options: z.object({
  show_on: z.unknown().optional(),
  visible_check: z.unknown().optional(),
  content_repeat: z.unknown().optional()
})
})
}), z.object({
  content_type: z.literal("block"),
  type: z.literal("image"),
  data: z.unknown()
}), z.object({
  content_type: z.literal("block"),
  type: z.literal("spacer"),
  data: z.unknown()
}), z.object({
  content_type: z.literal("block"),
  type: z.literal("text"),
  data: z.object({
  content: z.string(),
  display_options: z.object({
  show_on: z.unknown().optional(),
  visible_check: z.unknown().optional(),
  content_repeat: z.unknown().optional()
}),
  styles: z.object({
  background_color: z.unknown().optional(),
  block_background_color: z.unknown().optional(),
  block_border_color: z.unknown().optional(),
  block_border_style: z.unknown().optional(),
  block_border_width: z.unknown().optional(),
  block_padding_bottom: z.unknown().optional(),
  block_padding_left: z.unknown().optional(),
  block_padding_right: z.unknown().optional(),
  block_padding_top: z.unknown().optional(),
  color: z.unknown().optional(),
  extra_css_class: z.unknown().optional(),
  font_family: z.unknown().optional(),
  font_size: z.unknown().optional(),
  font_style: z.unknown().optional(),
  font_weight: z.unknown().optional(),
  inner_padding_bottom: z.unknown().optional(),
  inner_padding_left: z.unknown().optional(),
  inner_padding_right: z.unknown().optional(),
  inner_padding_top: z.unknown().optional(),
  letter_spacing: z.unknown().optional(),
  line_height: z.unknown().optional(),
  mobile_stretch_content: z.unknown().optional(),
  text_align: z.unknown().optional(),
  text_decoration: z.unknown().optional(),
  text_table_layout: z.unknown().optional()
})
})
})])
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_universal_content",
    description: "[GET] Get Universal Content",
    method: "GET",
    pathTemplate: "/api/template-universal-content/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the universal content"),
    "fields[template-universal-content]": z.array(z.enum(["name", "definition", "definition.content_type", "definition.type", "definition.data", "definition.data.content", "definition.data.display_options", "definition.data.display_options.show_on", "definition.data.display_options.visible_check", "definition.data.display_options.content_repeat", "definition.data.display_options.content_repeat.repeat_for", "definition.data.display_options.content_repeat.item_alias", "definition.data.styles", "definition.data.styles.background_color", "definition.data.styles.block_background_color", "definition.data.styles.block_border_color", "definition.data.styles.block_border_style", "definition.data.styles.block_border_width", "definition.data.styles.block_padding_bottom", "definition.data.styles.block_padding_left", "definition.data.styles.block_padding_right", "definition.data.styles.block_padding_top", "definition.data.styles.color", "definition.data.styles.extra_css_class", "definition.data.styles.font_family", "definition.data.styles.font_size", "definition.data.styles.font_style", "definition.data.styles.font_weight", "definition.data.styles.inner_padding_bottom", "definition.data.styles.inner_padding_left", "definition.data.styles.inner_padding_right", "definition.data.styles.inner_padding_top", "definition.data.styles.letter_spacing", "definition.data.styles.line_height", "definition.data.styles.mobile_stretch_content", "definition.data.styles.text_align", "definition.data.styles.text_decoration", "definition.data.styles.text_table_layout", "created", "updated", "screenshot_status", "screenshot_url"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[template-universal-content]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_universal_content",
    description: "[PATCH] Update Universal Content",
    method: "PATCH",
    pathTemplate: "/api/template-universal-content/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the template universal content"),
    "body": z.object({
  data: z.object({
  type: z.literal("template-universal-content"),
  id: z.string(),
  attributes: z.object({
  name: z.string().optional(),
  definition: z.union([z.object({
  content_type: z.literal("block"),
  type: z.literal("button"),
  data: z.unknown()
}), z.object({
  content_type: z.literal("block"),
  type: z.literal("drop_shadow"),
  data: z.unknown()
}), z.object({
  content_type: z.literal("block"),
  type: z.literal("horizontal_rule"),
  data: z.unknown()
}), z.object({
  content_type: z.literal("block"),
  type: z.literal("html"),
  data: z.object({
  content: z.string(),
  display_options: z.object({
  show_on: z.unknown().optional(),
  visible_check: z.unknown().optional(),
  content_repeat: z.unknown().optional()
})
})
}), z.object({
  content_type: z.literal("block"),
  type: z.literal("image"),
  data: z.unknown()
}), z.object({
  content_type: z.literal("block"),
  type: z.literal("spacer"),
  data: z.unknown()
}), z.object({
  content_type: z.literal("block"),
  type: z.literal("text"),
  data: z.object({
  content: z.string(),
  display_options: z.object({
  show_on: z.unknown().optional(),
  visible_check: z.unknown().optional(),
  content_repeat: z.unknown().optional()
}),
  styles: z.object({
  background_color: z.unknown().optional(),
  block_background_color: z.unknown().optional(),
  block_border_color: z.unknown().optional(),
  block_border_style: z.unknown().optional(),
  block_border_width: z.unknown().optional(),
  block_padding_bottom: z.unknown().optional(),
  block_padding_left: z.unknown().optional(),
  block_padding_right: z.unknown().optional(),
  block_padding_top: z.unknown().optional(),
  color: z.unknown().optional(),
  extra_css_class: z.unknown().optional(),
  font_family: z.unknown().optional(),
  font_size: z.unknown().optional(),
  font_style: z.unknown().optional(),
  font_weight: z.unknown().optional(),
  inner_padding_bottom: z.unknown().optional(),
  inner_padding_left: z.unknown().optional(),
  inner_padding_right: z.unknown().optional(),
  inner_padding_top: z.unknown().optional(),
  letter_spacing: z.unknown().optional(),
  line_height: z.unknown().optional(),
  mobile_stretch_content: z.unknown().optional(),
  text_align: z.unknown().optional(),
  text_decoration: z.unknown().optional(),
  text_table_layout: z.unknown().optional()
})
})
})]).optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_universal_content",
    description: "[DELETE] Delete Universal Content",
    method: "DELETE",
    pathTemplate: "/api/template-universal-content/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the template universal content")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "render_template",
    description: "[POST] Render Template",
    method: "POST",
    pathTemplate: "/api/template-render",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("template"),
  id: z.string(),
  attributes: z.object({
  context: z.record(z.unknown())
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "clone_template",
    description: "[POST] Clone Template",
    method: "POST",
    pathTemplate: "/api/template-clone",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("template"),
  id: z.string(),
  attributes: z.object({
  name: z.string().optional()
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_tracking_settings",
    description: "[GET] Get Tracking Settings",
    method: "GET",
    pathTemplate: "/api/tracking-settings",
    inputSchema: z.object({
    "fields[tracking-setting]": z.array(z.enum(["auto_add_parameters", "utm_source", "utm_source.flow", "utm_source.flow.type", "utm_source.flow.value", "utm_source.campaign", "utm_source.campaign.type", "utm_source.campaign.value", "utm_medium", "utm_medium.flow", "utm_medium.flow.type", "utm_medium.flow.value", "utm_medium.campaign", "utm_medium.campaign.type", "utm_medium.campaign.value", "utm_campaign", "utm_campaign.flow", "utm_campaign.flow.type", "utm_campaign.flow.value", "utm_campaign.campaign", "utm_campaign.campaign.type", "utm_campaign.campaign.value", "utm_id", "utm_id.flow", "utm_id.flow.type", "utm_id.flow.value", "utm_id.campaign", "utm_id.campaign.type", "utm_id.campaign.value", "utm_term", "utm_term.flow", "utm_term.flow.type", "utm_term.flow.value", "utm_term.campaign", "utm_term.campaign.type", "utm_term.campaign.value", "custom_parameters"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 1. Min: 1. Max: 1.").optional()
  }),
    params: [{"name":"fields[tracking-setting]","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "get_tracking_setting",
    description: "[GET] Get Tracking Setting",
    method: "GET",
    pathTemplate: "/api/tracking-settings/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The id of the tracking setting (account ID)."),
    "fields[tracking-setting]": z.array(z.enum(["auto_add_parameters", "utm_source", "utm_source.flow", "utm_source.flow.type", "utm_source.flow.value", "utm_source.campaign", "utm_source.campaign.type", "utm_source.campaign.value", "utm_medium", "utm_medium.flow", "utm_medium.flow.type", "utm_medium.flow.value", "utm_medium.campaign", "utm_medium.campaign.type", "utm_medium.campaign.value", "utm_campaign", "utm_campaign.flow", "utm_campaign.flow.type", "utm_campaign.flow.value", "utm_campaign.campaign", "utm_campaign.campaign.type", "utm_campaign.campaign.value", "utm_id", "utm_id.flow", "utm_id.flow.type", "utm_id.flow.value", "utm_id.campaign", "utm_id.campaign.type", "utm_id.campaign.value", "utm_term", "utm_term.flow", "utm_term.flow.type", "utm_term.flow.value", "utm_term.campaign", "utm_term.campaign.type", "utm_term.campaign.value", "custom_parameters"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[tracking-setting]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_tracking_setting",
    description: "[PATCH] Update Tracking Setting",
    method: "PATCH",
    pathTemplate: "/api/tracking-settings/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The id of the tracking setting (account ID)."),
    "body": z.object({
  data: z.object({
  type: z.literal("tracking-setting"),
  id: z.string(),
  attributes: z.object({
  auto_add_parameters: z.boolean().optional(),
  utm_source: z.object({
  flow: z.union([z.object({
  type: z.literal("dynamic"),
  value: z.enum(["email_subject", "flow_id", "flow_name", "link_alt_text", "message_name", "message_name_id", "message_type", "profile_external_id", "profile_id"])
}), z.object({
  type: z.literal("static"),
  value: z.string()
})]).optional(),
  campaign: z.union([z.object({
  type: z.literal("dynamic"),
  value: z.enum(["campaign_id", "campaign_name", "campaign_name_id", "campaign_name_send_day", "email_subject", "group_id", "group_name", "group_name_id", "link_alt_text", "message_type", "profile_external_id", "profile_id"])
}), z.object({
  type: z.literal("static"),
  value: z.string()
})]).optional()
}).optional(),
  utm_medium: z.object({
  flow: z.union([z.object({
  type: z.literal("dynamic"),
  value: z.enum(["email_subject", "flow_id", "flow_name", "link_alt_text", "message_name", "message_name_id", "message_type", "profile_external_id", "profile_id"])
}), z.object({
  type: z.literal("static"),
  value: z.string()
})]).optional(),
  campaign: z.union([z.object({
  type: z.literal("dynamic"),
  value: z.enum(["campaign_id", "campaign_name", "campaign_name_id", "campaign_name_send_day", "email_subject", "group_id", "group_name", "group_name_id", "link_alt_text", "message_type", "profile_external_id", "profile_id"])
}), z.object({
  type: z.literal("static"),
  value: z.string()
})]).optional()
}).optional(),
  utm_campaign: z.object({
  flow: z.union([z.object({
  type: z.literal("dynamic"),
  value: z.enum(["email_subject", "flow_id", "flow_name", "link_alt_text", "message_name", "message_name_id", "message_type", "profile_external_id", "profile_id"])
}), z.object({
  type: z.literal("static"),
  value: z.string()
})]).optional(),
  campaign: z.union([z.object({
  type: z.literal("dynamic"),
  value: z.enum(["campaign_id", "campaign_name", "campaign_name_id", "campaign_name_send_day", "email_subject", "group_id", "group_name", "group_name_id", "link_alt_text", "message_type", "profile_external_id", "profile_id"])
}), z.object({
  type: z.literal("static"),
  value: z.string()
})]).optional()
}).optional(),
  utm_id: z.object({
  flow: z.union([z.object({
  type: z.literal("dynamic"),
  value: z.enum(["email_subject", "flow_id", "flow_name", "link_alt_text", "message_name", "message_name_id", "message_type", "profile_external_id", "profile_id"])
}), z.object({
  type: z.literal("static"),
  value: z.string()
})]).optional(),
  campaign: z.union([z.object({
  type: z.literal("dynamic"),
  value: z.enum(["campaign_id", "campaign_name", "campaign_name_id", "campaign_name_send_day", "email_subject", "group_id", "group_name", "group_name_id", "link_alt_text", "message_type", "profile_external_id", "profile_id"])
}), z.object({
  type: z.literal("static"),
  value: z.string()
})]).optional()
}).optional(),
  utm_term: z.object({
  flow: z.union([z.object({
  type: z.literal("dynamic"),
  value: z.enum(["email_subject", "flow_id", "flow_name", "link_alt_text", "message_name", "message_name_id", "message_type", "profile_external_id", "profile_id"])
}), z.object({
  type: z.literal("static"),
  value: z.string()
})]).optional(),
  campaign: z.union([z.object({
  type: z.literal("dynamic"),
  value: z.enum(["campaign_id", "campaign_name", "campaign_name_id", "campaign_name_send_day", "email_subject", "group_id", "group_name", "group_name_id", "link_alt_text", "message_type", "profile_external_id", "profile_id"])
}), z.object({
  type: z.literal("static"),
  value: z.string()
})]).optional()
}).optional(),
  custom_parameters: z.array(z.object({
  flow: z.union([z.object({
  type: z.unknown(),
  value: z.unknown()
}), z.object({
  type: z.unknown(),
  value: z.unknown()
})]).optional(),
  campaign: z.union([z.object({
  type: z.unknown(),
  value: z.unknown()
}), z.object({
  type: z.unknown(),
  value: z.unknown()
})]).optional(),
  name: z.string()
})).optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "get_web_feeds",
    description: "[GET] Get Web Feeds",
    method: "GET",
    pathTemplate: "/api/web-feeds",
    inputSchema: z.object({
    "fields[web-feed]": z.array(z.enum(["name", "url", "request_method", "content_type", "created", "updated", "status"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`name`: `any`, `contains`, `equals`<br>`created`: `").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 5. Min: 1. Max: 20.").optional(),
    "sort": z.enum(["created", "-created", "name", "-name", "updated", "-updated"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"fields[web-feed]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_web_feed",
    description: "[POST] Create Web Feed",
    method: "POST",
    pathTemplate: "/api/web-feeds",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("web-feed"),
  attributes: z.object({
  name: z.string(),
  url: z.string(),
  request_method: z.enum(["get", "post"]),
  content_type: z.enum(["json", "xml"])
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_web_feed",
    description: "[GET] Get Web Feed",
    method: "GET",
    pathTemplate: "/api/web-feeds/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the web feed"),
    "fields[web-feed]": z.array(z.enum(["name", "url", "request_method", "content_type", "created", "updated", "status"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[web-feed]","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_web_feed",
    description: "[PATCH] Update Web Feed",
    method: "PATCH",
    pathTemplate: "/api/web-feeds/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the web feed"),
    "body": z.object({
  data: z.object({
  type: z.literal("web-feed"),
  id: z.string(),
  attributes: z.object({
  name: z.string().optional(),
  url: z.string().optional(),
  request_method: z.enum(["get", "post"]).optional(),
  content_type: z.enum(["json", "xml"]).optional()
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_web_feed",
    description: "[DELETE] Delete Web Feed",
    method: "DELETE",
    pathTemplate: "/api/web-feeds/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the web feed")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_webhooks",
    description: "[GET] Get Webhooks",
    method: "GET",
    pathTemplate: "/api/webhooks",
    inputSchema: z.object({
    "fields[webhook]": z.array(z.enum(["name", "description", "endpoint_url", "enabled", "created_at", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("webhook-topics")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"fields[webhook]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_webhook",
    description: "[POST] Create Webhook",
    method: "POST",
    pathTemplate: "/api/webhooks",
    inputSchema: z.object({
    "body": z.object({
  data: z.object({
  type: z.literal("webhook"),
  attributes: z.object({
  name: z.string(),
  description: z.string().optional(),
  endpoint_url: z.string(),
  secret_key: z.string()
}),
  relationships: z.object({
  "webhook-topics": z.object({
  data: z.array(z.object({
  type: z.literal("webhook-topic"),
  id: z.string()
})).optional()
})
})
})
}).describe("JSON request body")
  }),
    params: [],
    hasBody: true,
  },
  {
    name: "get_webhook",
    description: "[GET] Get Webhook",
    method: "GET",
    pathTemplate: "/api/webhooks/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the webhook."),
    "fields[webhook]": z.array(z.enum(["name", "description", "endpoint_url", "enabled", "created_at", "updated_at"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "include": z.array(z.literal("webhook-topics")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#relationships").optional()
  }),
    params: [{"name":"id","in":"path","required":true},{"name":"fields[webhook]","in":"query","required":false},{"name":"include","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "update_webhook",
    description: "[PATCH] Update Webhook",
    method: "PATCH",
    pathTemplate: "/api/webhooks/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the webhook."),
    "body": z.object({
  data: z.object({
  type: z.literal("webhook"),
  id: z.string(),
  attributes: z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  endpoint_url: z.string().optional(),
  secret_key: z.string().optional(),
  enabled: z.boolean().optional()
}),
  relationships: z.object({
  "webhook-topics": z.object({
  data: z.array(z.object({
  type: z.literal("webhook-topic"),
  id: z.string()
})).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: true,
  },
  {
    name: "delete_webhook",
    description: "[DELETE] Delete Webhook",
    method: "DELETE",
    pathTemplate: "/api/webhooks/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the webhook.")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_webhook_topics",
    description: "[GET] Get Webhook Topics",
    method: "GET",
    pathTemplate: "/api/webhook-topics",
    inputSchema: z.object({}),
    params: [],
    hasBody: false,
  },
  {
    name: "get_webhook_topic",
    description: "[GET] Get Webhook Topic",
    method: "GET",
    pathTemplate: "/api/webhook-topics/{id}",
    inputSchema: z.object({
    "id": z.string().describe("The ID of the webhook topic.")
  }),
    params: [{"name":"id","in":"path","required":true}],
    hasBody: false,
  },
  {
    name: "get_client_review_values_reports",
    description: "[GET] Get Client Review Values Reports",
    method: "GET",
    pathTemplate: "/client/review-values-reports",
    inputSchema: z.object({
    "company_id": z.string().describe("Your Public API Key / Site ID. See [this article](https://help.klaviyo.com/hc/en-us/articles/115005062267) for more details."),
    "fields[review-values-report]": z.array(z.literal("results")).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`product_external_ids`: `any`, `equals`").optional(),
    "group_by": z.enum(["company_id", "product_id"]).describe("group by value for this report"),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional(),
    "statistics": z.string().describe("list of statistics to calculate for this report"),
    "timeframe": z.enum(["all_time", "last_30_days", "last_365_days", "last_90_days"]).describe("timeframe window for value report")
  }),
    params: [{"name":"company_id","in":"query","required":true},{"name":"fields[review-values-report]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"group_by","in":"query","required":true},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"statistics","in":"query","required":true},{"name":"timeframe","in":"query","required":true}],
    hasBody: false,
  },
  {
    name: "get_client_reviews",
    description: "[GET] Get Client Reviews",
    method: "GET",
    pathTemplate: "/client/reviews",
    inputSchema: z.object({
    "company_id": z.string().describe("Your Public API Key / Site ID. See [this article](https://help.klaviyo.com/hc/en-us/articles/115005062267) for more details."),
    "fields[review]": z.array(z.enum(["status", "status.value", "status.rejection_reason", "status.rejection_reason.reason", "status.rejection_reason.status_explanation", "verified", "review_type", "created", "updated", "images", "product", "product.url", "product.name", "product.image_url", "product.external_id", "rating", "author", "content", "title", "smart_quote", "public_reply", "public_reply.content", "public_reply.author", "public_reply.updated"])).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sparse-fieldsets").optional(),
    "filter": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#filtering<br>Allowed field(s)/operator(s):<br>`status`: `equals`<br>`review_type`: `equals`<br>`r").optional(),
    "page[cursor]": z.string().describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#pagination").optional(),
    "page[size]": z.number().describe("Default: 20. Min: 1. Max: 100.").optional(),
    "sort": z.enum(["created", "-created", "rating", "-rating", "updated", "-updated"]).describe("For more information please visit https://developers.klaviyo.com/en/v2026-01-15/reference/api-overview#sorting").optional()
  }),
    params: [{"name":"company_id","in":"query","required":true},{"name":"fields[review]","in":"query","required":false},{"name":"filter","in":"query","required":false},{"name":"page[cursor]","in":"query","required":false},{"name":"page[size]","in":"query","required":false},{"name":"sort","in":"query","required":false}],
    hasBody: false,
  },
  {
    name: "create_client_review",
    description: "[POST] Create Client Review",
    method: "POST",
    pathTemplate: "/client/reviews",
    inputSchema: z.object({
    "company_id": z.string().describe("Your Public API Key / Site ID. See [this article](https://help.klaviyo.com/hc/en-us/articles/115005062267) for more details."),
    "body": z.object({
  data: z.object({
  type: z.literal("review"),
  attributes: z.object({
  review_type: z.enum(["question", "rating", "review", "store"]),
  email: z.string(),
  author: z.string(),
  content: z.string(),
  incentive_type: z.enum(["coupon_or_discount", "employee_review", "free_product", "loyalty_points", "other", "paid_promotion", "sweepstakes_entry"]).optional(),
  product: z.object({
  external_id: z.string(),
  integration_key: z.enum(["shopify", "woocommerce"])
}).optional(),
  rating: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]).optional(),
  title: z.string().optional(),
  custom_questions: z.array(z.object({
  id: z.string(),
  answers: z.array(z.string())
})).optional(),
  images: z.array(z.string()).optional()
}),
  relationships: z.object({
  order: z.object({
  data: z.object({
  type: z.literal("order"),
  id: z.string()
}).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [{"name":"company_id","in":"query","required":true}],
    hasBody: true,
  },
  {
    name: "create_client_subscription",
    description: "[POST] Create Client Subscription",
    method: "POST",
    pathTemplate: "/client/subscriptions",
    inputSchema: z.object({
    "company_id": z.string().describe("Your Public API Key / Site ID. See [this article](https://help.klaviyo.com/hc/en-us/articles/115005062267) for more details."),
    "body": z.object({
  data: z.object({
  type: z.literal("subscription"),
  attributes: z.object({
  custom_source: z.string().optional(),
  profile: z.object({
  data: z.object({
  type: z.literal("profile"),
  id: z.string().optional(),
  attributes: z.object({
  email: z.string().optional(),
  phone_number: z.string().optional(),
  external_id: z.string().optional(),
  _kx: z.string().optional(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  organization: z.string().optional(),
  locale: z.string().optional(),
  title: z.string().optional(),
  image: z.string().optional(),
  location: z.object({
  address1: z.unknown().optional(),
  address2: z.unknown().optional(),
  city: z.unknown().optional(),
  country: z.unknown().optional(),
  latitude: z.unknown().optional(),
  longitude: z.unknown().optional(),
  region: z.unknown().optional(),
  zip: z.unknown().optional(),
  timezone: z.unknown().optional(),
  ip: z.unknown().optional()
}).optional(),
  properties: z.record(z.unknown()).optional(),
  meta: z.object({
  patch_properties: z.unknown().optional()
}).optional(),
  subscriptions: z.object({
  email: z.unknown().optional(),
  sms: z.unknown().optional(),
  whatsapp: z.unknown().optional()
}).optional()
})
})
})
}),
  relationships: z.object({
  list: z.object({
  data: z.object({
  type: z.literal("list"),
  id: z.string()
}).optional()
})
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"company_id","in":"query","required":true}],
    hasBody: true,
  },
  {
    name: "create_client_push_token",
    description: "[POST] Create or Update Client Push Token",
    method: "POST",
    pathTemplate: "/client/push-tokens",
    inputSchema: z.object({
    "company_id": z.string().describe("Your Public API Key / Site ID. See [this article](https://help.klaviyo.com/hc/en-us/articles/115005062267) for more details."),
    "body": z.object({
  data: z.object({
  type: z.literal("push-token"),
  attributes: z.object({
  token: z.string(),
  platform: z.enum(["android", "ios"]),
  enablement_status: z.enum(["AUTHORIZED", "DENIED", "NOT_DETERMINED", "PROVISIONAL", "UNAUTHORIZED"]).optional(),
  vendor: z.enum(["apns", "fcm"]),
  background: z.enum(["AVAILABLE", "DENIED", "RESTRICTED"]).optional(),
  device_metadata: z.object({
  device_id: z.string().optional(),
  klaviyo_sdk: z.enum(["android", "flutter", "flutter_community", "react_native", "swift"]).optional(),
  sdk_version: z.string().optional(),
  device_model: z.string().optional(),
  os_name: z.enum(["android", "ios", "ipados", "macos", "tvos"]).optional(),
  os_version: z.string().optional(),
  manufacturer: z.string().optional(),
  app_name: z.string().optional(),
  app_version: z.string().optional(),
  app_build: z.string().optional(),
  app_id: z.string().optional(),
  environment: z.enum(["debug", "release"]).optional()
}).optional(),
  profile: z.object({
  data: z.object({
  type: z.literal("profile"),
  id: z.string().optional(),
  attributes: z.object({
  phone_number: z.string().optional(),
  external_id: z.string().optional(),
  _kx: z.string().optional(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  organization: z.string().optional(),
  locale: z.string().optional(),
  title: z.string().optional(),
  image: z.string().optional(),
  location: z.object({
  address1: z.unknown().optional(),
  address2: z.unknown().optional(),
  city: z.unknown().optional(),
  country: z.unknown().optional(),
  latitude: z.unknown().optional(),
  longitude: z.unknown().optional(),
  region: z.unknown().optional(),
  zip: z.unknown().optional(),
  timezone: z.unknown().optional(),
  ip: z.unknown().optional()
}).optional(),
  properties: z.record(z.unknown()).optional(),
  meta: z.object({
  patch_properties: z.unknown().optional()
}).optional(),
  email: z.string().optional()
})
})
})
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"company_id","in":"query","required":true}],
    hasBody: true,
  },
  {
    name: "unregister_client_push_token",
    description: "[POST] Unregister Client Push Token",
    method: "POST",
    pathTemplate: "/client/push-token-unregister",
    inputSchema: z.object({
    "company_id": z.string().describe("Your Public API Key / Site ID. See [this article](https://help.klaviyo.com/hc/en-us/articles/115005062267) for more details."),
    "body": z.object({
  data: z.object({
  type: z.literal("push-token-unregister"),
  attributes: z.object({
  token: z.string(),
  platform: z.enum(["android", "ios"]),
  vendor: z.enum(["apns", "fcm"]).optional(),
  profile: z.object({
  data: z.object({
  type: z.literal("profile"),
  id: z.string().optional(),
  attributes: z.object({
  email: z.string().optional(),
  phone_number: z.string().optional(),
  external_id: z.string().optional(),
  _kx: z.string().optional(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  organization: z.string().optional(),
  locale: z.string().optional(),
  title: z.string().optional(),
  image: z.string().optional(),
  location: z.object({
  address1: z.unknown().optional(),
  address2: z.unknown().optional(),
  city: z.unknown().optional(),
  country: z.unknown().optional(),
  latitude: z.unknown().optional(),
  longitude: z.unknown().optional(),
  region: z.unknown().optional(),
  zip: z.unknown().optional(),
  timezone: z.unknown().optional(),
  ip: z.unknown().optional()
}).optional(),
  properties: z.record(z.unknown()).optional()
}),
  meta: z.object({
  patch_properties: z.object({
  append: z.unknown().optional(),
  unappend: z.unknown().optional(),
  unset: z.unknown().optional()
}).optional()
}).optional()
})
})
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"company_id","in":"query","required":true}],
    hasBody: true,
  },
  {
    name: "create_client_event",
    description: "[POST] Create Client Event",
    method: "POST",
    pathTemplate: "/client/events",
    inputSchema: z.object({
    "company_id": z.string().describe("Your Public API Key / Site ID. See [this article](https://help.klaviyo.com/hc/en-us/articles/115005062267) for more details."),
    "body": z.object({
  data: z.object({
  type: z.literal("event"),
  attributes: z.object({
  properties: z.record(z.unknown()),
  time: z.string().optional(),
  value: z.number().optional(),
  value_currency: z.string().optional(),
  unique_id: z.string().optional(),
  metric: z.object({
  data: z.object({
  type: z.literal("metric"),
  attributes: z.object({
  name: z.string(),
  service: z.string().optional()
})
})
}),
  profile: z.object({
  data: z.object({
  type: z.literal("profile"),
  id: z.string().optional(),
  attributes: z.object({
  email: z.string().optional(),
  phone_number: z.string().optional(),
  external_id: z.string().optional(),
  anonymous_id: z.string().optional(),
  _kx: z.string().optional(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  organization: z.string().optional(),
  locale: z.string().optional(),
  title: z.string().optional(),
  image: z.string().optional(),
  location: z.object({
  address1: z.unknown().optional(),
  address2: z.unknown().optional(),
  city: z.unknown().optional(),
  country: z.unknown().optional(),
  latitude: z.unknown().optional(),
  longitude: z.unknown().optional(),
  region: z.unknown().optional(),
  zip: z.unknown().optional(),
  timezone: z.unknown().optional(),
  ip: z.unknown().optional()
}).optional(),
  properties: z.record(z.unknown()).optional(),
  meta: z.object({
  patch_properties: z.unknown().optional()
}).optional()
})
})
})
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"company_id","in":"query","required":true}],
    hasBody: true,
  },
  {
    name: "create_client_profile",
    description: "[POST] Create or Update Client Profile",
    method: "POST",
    pathTemplate: "/client/profiles",
    inputSchema: z.object({
    "company_id": z.string().describe("Your Public API Key / Site ID. See [this article](https://help.klaviyo.com/hc/en-us/articles/115005062267) for more details."),
    "body": z.object({
  data: z.object({
  type: z.literal("profile"),
  id: z.string().optional(),
  attributes: z.object({
  email: z.string().optional(),
  phone_number: z.string().optional(),
  external_id: z.string().optional(),
  anonymous_id: z.string().optional(),
  _kx: z.string().optional(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  organization: z.string().optional(),
  locale: z.string().optional(),
  title: z.string().optional(),
  image: z.string().optional(),
  location: z.object({
  address1: z.string().optional(),
  address2: z.string().optional(),
  city: z.string().optional(),
  country: z.string().optional(),
  latitude: z.union([z.string(), z.number()]).optional(),
  longitude: z.union([z.string(), z.number()]).optional(),
  region: z.string().optional(),
  zip: z.string().optional(),
  timezone: z.string().optional(),
  ip: z.string().optional()
}).optional(),
  properties: z.record(z.unknown()).optional()
}),
  meta: z.object({
  patch_properties: z.object({
  append: z.record(z.unknown()).optional(),
  unappend: z.record(z.unknown()).optional(),
  unset: z.union([z.string(), z.array(z.string())]).optional()
}).optional()
}).optional()
})
}).describe("JSON request body")
  }),
    params: [{"name":"company_id","in":"query","required":true}],
    hasBody: true,
  },
  {
    name: "bulk_create_client_events",
    description: "[POST] Bulk Create Client Events",
    method: "POST",
    pathTemplate: "/client/event-bulk-create",
    inputSchema: z.object({
    "company_id": z.string().describe("Your Public API Key / Site ID. See [this article](https://help.klaviyo.com/hc/en-us/articles/115005062267) for more details."),
    "body": z.object({
  data: z.object({
  type: z.literal("event-bulk-create"),
  attributes: z.object({
  profile: z.object({
  data: z.object({
  type: z.literal("profile"),
  id: z.string().optional(),
  attributes: z.object({
  email: z.string().optional(),
  phone_number: z.string().optional(),
  external_id: z.string().optional(),
  anonymous_id: z.string().optional(),
  _kx: z.string().optional(),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  organization: z.string().optional(),
  locale: z.string().optional(),
  title: z.string().optional(),
  image: z.string().optional(),
  location: z.object({
  address1: z.unknown().optional(),
  address2: z.unknown().optional(),
  city: z.unknown().optional(),
  country: z.unknown().optional(),
  latitude: z.unknown().optional(),
  longitude: z.unknown().optional(),
  region: z.unknown().optional(),
  zip: z.unknown().optional(),
  timezone: z.unknown().optional(),
  ip: z.unknown().optional()
}).optional(),
  properties: z.record(z.unknown()).optional()
}),
  meta: z.object({
  patch_properties: z.object({
  append: z.unknown().optional(),
  unappend: z.unknown().optional(),
  unset: z.unknown().optional()
}).optional()
}).optional()
})
}),
  events: z.object({
  data: z.array(z.object({
  type: z.literal("event"),
  attributes: z.object({
  properties: z.unknown(),
  time: z.unknown().optional(),
  value: z.unknown().optional(),
  value_currency: z.unknown().optional(),
  metric: z.unknown(),
  unique_id: z.unknown().optional()
})
}))
})
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"company_id","in":"query","required":true}],
    hasBody: true,
  },
  {
    name: "create_client_back_in_stock_subscription",
    description: "[POST] Create Client Back In Stock Subscription",
    method: "POST",
    pathTemplate: "/client/back-in-stock-subscriptions",
    inputSchema: z.object({
    "company_id": z.string().describe("Your Public API Key / Site ID. See [this article](https://help.klaviyo.com/hc/en-us/articles/115005062267) for more details."),
    "body": z.object({
  data: z.object({
  type: z.literal("back-in-stock-subscription"),
  attributes: z.object({
  channels: z.array(z.enum(["EMAIL", "PUSH", "SMS", "WHATSAPP"])),
  profile: z.object({
  data: z.object({
  type: z.literal("profile"),
  id: z.string().optional(),
  attributes: z.object({
  email: z.string().optional(),
  phone_number: z.string().optional(),
  external_id: z.string().optional()
})
})
})
}),
  relationships: z.object({
  variant: z.object({
  data: z.object({
  type: z.literal("catalog-variant"),
  id: z.string()
}).optional()
})
})
})
}).describe("JSON request body")
  }),
    params: [{"name":"company_id","in":"query","required":true}],
    hasBody: true,
  },
];
