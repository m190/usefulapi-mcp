# Roomsy MCP by usefulapi

Use your [Roomsy](https://roomsy.com) account from Claude, Cursor, or any MCP client. Read bookings, arrivals, departures, rates, availability and charges of a property, all read only. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://roomsy.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://roomsy.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http roomsy https://roomsy.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=roomsy&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Froomsy.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "roomsy": {
      "url": "https://roomsy.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Roomsy credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/roomsy/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Roomsy API key** (Settings → Other → API Access: turn on Enable API Access, then copy Your API Key; the API needs the Pro plan or above). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `roomsy_get_property` | read | Get the property |
| `roomsy_list_room_types` | read | List room types |
| `roomsy_list_rooms` | read | List rooms |
| `roomsy_get_average_daily_rate` | read | Get average daily rate |
| `roomsy_list_rate_plans` | read | List rate plans |
| `roomsy_check_availability` | read | Check availability |
| `roomsy_list_bookings` | read | List bookings |
| `roomsy_get_booking` | read | Get a booking |
| `roomsy_get_booking_charges` | read | Get booking charges |
| `roomsy_get_booking_payments` | read | Get booking payments |
| `roomsy_list_arrivals` | read | List arrivals |
| `roomsy_list_departures` | read | List departures |
| `roomsy_usage_status` | meta | Usage status (free-tier meter) |
| `roomsy_request_feature` | meta | Request a missing feature |
| `roomsy_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `roomsy_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/roomsy/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `roomsy_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `roomsy_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `roomsy_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
