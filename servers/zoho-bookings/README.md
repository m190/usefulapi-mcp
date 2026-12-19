# Zoho Bookings MCP by usefulapi

Use your [Zoho Bookings](https://www.zoho.com/bookings/) account from Claude, Cursor, or any MCP client. Read workspaces, services, staff and open slots, and book, reschedule or cancel appointments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://zoho-bookings.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://zoho-bookings.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http zoho-bookings https://zoho-bookings.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=zoho-bookings&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fzoho-bookings.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "zoho-bookings": {
      "url": "https://zoho-bookings.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Zoho Bookings account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/zoho-bookings/

<!-- connect:end (generated above, edit below) -->

On first connect you choose your Zoho data center, sign in to Zoho Bookings and approve access. The server stores the access per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `zohobookings_list_workspaces` | read | List workspaces |
| `zohobookings_list_services` | read | List services |
| `zohobookings_list_staff` | read | List staff |
| `zohobookings_get_availability` | read | Get available slots |
| `zohobookings_get_appointment` | read | Get an appointment |
| `zohobookings_book_appointment` | **write** | Book an appointment |
| `zohobookings_reschedule_appointment` | **write** | Reschedule an appointment |
| `zohobookings_update_appointment_status` | **write** | Cancel or change booking status |
| `zohobookings_usage_status` | meta | Usage status (free-tier meter) |
| `zohobookings_request_feature` | meta | Request a missing feature |
| `zohobookings_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `zohobookings_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/zoho-bookings/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `zohobookings_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `zohobookings_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `zohobookings_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
