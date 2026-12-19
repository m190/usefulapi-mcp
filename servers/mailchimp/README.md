# Mailchimp MCP by usefulapi

Use your [Mailchimp](https://mailchimp.com) account from Claude, Cursor, or any MCP client — read audiences, members, campaigns and reports, and add, update, tag or archive subscribers. Hosted,
no local install: connect with your own credentials.

**Live endpoint:** `https://mailchimp.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mailchimp.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mailchimp https://mailchimp.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mailchimp&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmailchimp.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mailchimp": {
      "url": "https://mailchimp.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mailchimp credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mailchimp/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Mailchimp API key** (Account & billing → Extras → API keys — include the `-us21` datacenter suffix). It is validated, stored per-user, and scoped to you — no
keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mailchimp_get_account` | read | Get account |
| `mailchimp_list_audiences` | read | List audiences (lists) |
| `mailchimp_get_audience` | read | Get audience (list) |
| `mailchimp_list_members` | read | List members |
| `mailchimp_get_member` | read | Get member |
| `mailchimp_search_members` | read | Search members |
| `mailchimp_list_campaigns` | read | List campaigns |
| `mailchimp_get_campaign` | read | Get campaign |
| `mailchimp_list_reports` | read | List reports |
| `mailchimp_get_campaign_report` | read | Get campaign report |
| `mailchimp_list_automations` | read | List automations |
| `mailchimp_list_templates` | read | List templates |
| `mailchimp_list_segments` | read | List segments |
| `mailchimp_list_interest_groups` | read | List interest groups |
| `mailchimp_list_member_tags` | read | List member tags |
| `mailchimp_get_campaign_content` | read | Get campaign content |
| `mailchimp_get_send_checklist` | read | Get campaign send checklist |
| `mailchimp_get_automation` | read | Get automation |
| `mailchimp_list_automation_emails` | read | List automation emails |
| `mailchimp_get_automation_email` | read | Get automation email |
| `mailchimp_list_stores` | read | List e-commerce stores |
| `mailchimp_list_store_orders` | read | List store orders |
| `mailchimp_list_store_carts` | read | List store carts |
| `mailchimp_list_landing_pages` | read | List landing pages |
| `mailchimp_get_landing_page` | read | Get landing page |
| `mailchimp_add_member` | **write** | Add member |
| `mailchimp_update_member` | **write** | Update member |
| `mailchimp_add_member_tags` | **write** | Add/remove member tags |
| `mailchimp_archive_member` | **write** | Archive member |
| `mailchimp_create_campaign` | **write** | Create campaign draft |
| `mailchimp_update_campaign` | **write** | Update campaign draft |
| `mailchimp_set_campaign_content` | **write** | Set campaign content |
| `mailchimp_send_test_email` | **write** | Send campaign test email |
| `mailchimp_schedule_campaign` | **write** | Schedule campaign |
| `mailchimp_unschedule_campaign` | **write** | Unschedule campaign |
| `mailchimp_send_campaign` | **write** | Send campaign now |
| `mailchimp_update_automation_email` | **write** | Update automation email |
| `mailchimp_pause_automation_emails` | **write** | Pause automation emails |
| `mailchimp_start_automation_emails` | **write** | Start automation emails |
| `mailchimp_create_landing_page` | **write** | Create landing page |
| `mailchimp_publish_landing_page` | **write** | Publish landing page |
| `mailchimp_usage_status` | meta | Usage status (free-tier meter) |
| `mailchimp_request_feature` | meta | Request a missing feature |
| `mailchimp_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mailchimp_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mailchimp/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mailchimp_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mailchimp_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mailchimp_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
