# yAppointment MCP by usefulapi

Use your [yAppointment](https://www.yappointment.com) account from Claude, Cursor, or any MCP client. It reads bookings, services, staff, locations, customers and booking statistics, finds open slots, creates or updates customers, and creates, updates or cancels bookings. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://yappointment.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://yappointment.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http yappointment https://yappointment.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=yappointment&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fyappointment.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "yappointment": {
      "url": "https://yappointment.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you enter your own yAppointment app's client ID and secret, then sign in with your yAppointment account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/yappointment/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **client ID** and **client secret** of your yAppointment OAuth app. A company admin creates the app under Developers → OAuth Apps → Create app. Then you sign in to yAppointment and approve access. The server stores the client secret encrypted and keeps the OAuth tokens for your sign-in. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `yappointment_get_account` | read | Get account context |
| `yappointment_list_services` | read | List services |
| `yappointment_list_employees` | read | List employees |
| `yappointment_list_locations` | read | List locations |
| `yappointment_list_bookings` | read | List bookings |
| `yappointment_get_booking` | read | Get a booking |
| `yappointment_get_booking_summary` | read | Get booking statistics |
| `yappointment_get_available_slots` | read | Get available time slots |
| `yappointment_list_customers` | read | List customers |
| `yappointment_get_customer` | read | Get a customer |
| `yappointment_create_booking` | **write** | Create a booking |
| `yappointment_update_booking` | **write** | Update a booking |
| `yappointment_cancel_booking` | **write** | Cancel a booking |
| `yappointment_create_customer` | **write** | Create a customer |
| `yappointment_update_customer` | **write** | Update a customer |
| `yappointment_usage_status` | meta | Usage status (free-tier meter) |
| `yappointment_request_feature` | meta | Request a missing feature |
| `yappointment_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `yappointment_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/yappointment/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `yappointment_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `yappointment_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `yappointment_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
