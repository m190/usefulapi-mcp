# Resly MCP by usefulapi

Use your [Resly](https://www.resly.com) account from Claude, Cursor, or any MCP client. Read reservations, in-house guests, rooms, rates and guest conversations, and set room status, send guest messages or change one day's rate. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://resly.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://resly.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http resly https://resly.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=resly&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fresly.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "resly": {
      "url": "https://resly.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Resly credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/resly/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Resly Account ID** and an **API key** (Settings → Integrations → API Key in Resly). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `resly_get_property` | read | Get property details |
| `resly_list_agents` | read | List agents |
| `resly_list_reservations` | read | List reservations |
| `resly_get_reservation` | read | Get reservation |
| `resly_list_in_house_reservations` | read | List in-house guests |
| `resly_list_room_types` | read | List room types |
| `resly_get_room_type` | read | Get room type |
| `resly_get_room_type_inventory` | read | Get room type availability |
| `resly_list_rooms` | read | List rooms |
| `resly_get_room` | read | Get room |
| `resly_list_rate_plans` | read | List rate plans |
| `resly_get_rates` | read | Get rates and restrictions |
| `resly_list_conversations` | read | List conversations |
| `resly_list_service_items` | read | List service items |
| `resly_update_room_housekeeping` | **write** | Set room housekeeping status |
| `resly_send_message` | **write** | Send guest message |
| `resly_update_rate` | **write** | Update one day's rate |
| `resly_usage_status` | meta | Usage status (free-tier meter) |
| `resly_request_feature` | meta | Request a missing feature |
| `resly_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `resly_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/resly/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `resly_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `resly_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `resly_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
