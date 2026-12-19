# EasyWeek MCP by usefulapi

Use your [EasyWeek](https://easyweek.io) account from Claude, Cursor, or any MCP client. Read locations, staff, services, open slots, bookings and customers, add customers and bookings, and change bookings. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://easyweek.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://easyweek.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http easyweek https://easyweek.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=easyweek&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Feasyweek.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "easyweek": {
      "url": "https://easyweek.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your EasyWeek credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/easyweek/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **EasyWeek API key** (Settings → Developers → API keys; the full key is shown only once) and your **workspace slug** (the workspace part of your EasyWeek address). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `easyweek_get_workspace` | read | Get workspace |
| `easyweek_list_locations` | read | List locations |
| `easyweek_list_staffers` | read | List staff |
| `easyweek_list_staffer_categories` | read | List staff categories |
| `easyweek_list_services` | read | List services |
| `easyweek_list_service_categories` | read | List service categories |
| `easyweek_get_service` | read | Get service |
| `easyweek_get_available_slots` | read | Get available time slots |
| `easyweek_get_next_available_slots` | read | Get next available slots |
| `easyweek_list_bookings` | read | List bookings |
| `easyweek_get_booking` | read | Get booking |
| `easyweek_list_booking_statuses` | read | List booking statuses |
| `easyweek_list_customers` | read | List customers |
| `easyweek_get_customer` | read | Get customer |
| `easyweek_create_booking` | **write** | Create booking |
| `easyweek_create_customer` | **write** | Create customer |
| `easyweek_update_booking_status` | **write** | Update booking status |
| `easyweek_reschedule_booking` | **write** | Reschedule booking |
| `easyweek_cancel_booking` | **write** | Cancel booking |
| `easyweek_update_booking_notes` | **write** | Update booking public note |
| `easyweek_usage_status` | meta | Usage status (free-tier meter) |
| `easyweek_request_feature` | meta | Request a missing feature |
| `easyweek_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `easyweek_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/easyweek/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `easyweek_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `easyweek_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `easyweek_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
