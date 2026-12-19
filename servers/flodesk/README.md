# Flodesk MCP by usefulapi

Use your [Flodesk](https://flodesk.com) account from Claude, Cursor, or any MCP client. Read subscribers, segments, campaigns and workflows, and add, move or unsubscribe subscribers and manage webhooks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://flodesk.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://flodesk.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http flodesk https://flodesk.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=flodesk&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fflodesk.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "flodesk": {
      "url": "https://flodesk.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Flodesk credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/flodesk/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Flodesk API key** (My Account → Integrations → API keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `flodesk_list_subscribers` | read | List subscribers |
| `flodesk_get_subscriber` | read | Get subscriber |
| `flodesk_list_segments` | read | List segments |
| `flodesk_get_segment` | read | Get segment |
| `flodesk_list_segment_colors` | read | List segment colors |
| `flodesk_create_segment` | **write** | Create segment |
| `flodesk_list_custom_fields` | read | List custom fields |
| `flodesk_list_all_custom_fields` | read | List all custom fields |
| `flodesk_create_custom_field` | **write** | Create custom field |
| `flodesk_list_campaigns` | read | List campaigns |
| `flodesk_list_workflows` | read | List workflows |
| `flodesk_upsert_subscriber` | **write** | Create or update subscriber |
| `flodesk_upsert_subscribers_batch` | **write** | Batch create or update subscribers |
| `flodesk_add_subscriber_to_segments` | **write** | Add subscriber to segments |
| `flodesk_remove_subscriber_from_segments` | **write** | Remove subscriber from segments |
| `flodesk_unsubscribe_subscriber` | **write** | Unsubscribe subscriber |
| `flodesk_add_subscriber_to_workflow` | **write** | Add subscriber to workflow |
| `flodesk_remove_subscriber_from_workflow` | **write** | Remove subscriber from workflow |
| `flodesk_list_webhooks` | read | List webhooks |
| `flodesk_get_webhook` | read | Get webhook |
| `flodesk_create_webhook` | **write** | Create webhook |
| `flodesk_update_webhook` | **write** | Update webhook |
| `flodesk_delete_webhook` | **write** | Delete webhook |
| `flodesk_usage_status` | meta | Usage status (free-tier meter) |
| `flodesk_request_feature` | meta | Request a missing feature |
| `flodesk_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `flodesk_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/flodesk/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `flodesk_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `flodesk_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `flodesk_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
