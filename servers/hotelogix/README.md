# Hotelogix MCP by usefulapi

Use your [Hotelogix](https://www.hotelogix.com) account from Claude, Cursor, or any MCP client. Read arrivals, departures, bookings, room availability, guests, invoices, folios and payments, in read-only mode. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://hotelogix.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hotelogix.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hotelogix https://hotelogix.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hotelogix&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhotelogix.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hotelogix": {
      "url": "https://hotelogix.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Hotelogix credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hotelogix/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **consumer key and secret** issued by Hotelogix support, your **Hotel ID**, a **Counter ID**, a dedicated Hotelogix user's **email** and, if the user has one, **password**, and whether to open a closed counter at login. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hotelogix_get_hotel_data` | read | Get hotel data |
| `hotelogix_get_house_status` | read | Get house status (availability by room type) |
| `hotelogix_list_bookings` | read | List bookings |
| `hotelogix_list_checkins` | read | List check-ins for a date |
| `hotelogix_list_checkouts` | read | List check-outs for a date |
| `hotelogix_get_booking` | read | Get booking by code |
| `hotelogix_get_group` | read | Get group booking by code |
| `hotelogix_search_bookings` | read | Search bookings |
| `hotelogix_get_guest` | read | Get guest profile |
| `hotelogix_list_dnrs` | read | List out-of-order rooms (DNR) and house use |
| `hotelogix_list_invoices` | read | List invoices by date |
| `hotelogix_get_booking_invoices` | read | List invoices of a booking |
| `hotelogix_get_invoice` | read | Get invoice |
| `hotelogix_get_account_statement` | read | Get account statement of a booking |
| `hotelogix_list_payments` | read | List payments |
| `hotelogix_usage_status` | meta | Usage status (free-tier meter) |
| `hotelogix_request_feature` | meta | Request a missing feature |
| `hotelogix_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hotelogix_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hotelogix/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hotelogix_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hotelogix_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hotelogix_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
