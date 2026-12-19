# Ticket Tailor MCP by usefulapi

Use your [Ticket Tailor](https://www.tickettailor.com) account from Claude, Cursor, or any MCP client. It reads events, orders, issued tickets, check-ins, memberships, holds, discounts and vouchers, and makes no changes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://ticket-tailor.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://ticket-tailor.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http ticket-tailor https://ticket-tailor.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=ticket-tailor&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fticket-tailor.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "ticket-tailor": {
      "url": "https://ticket-tailor.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Ticket Tailor credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/ticket-tailor/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Ticket Tailor API key**, found in box office settings → API. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `tickettailor_get_api_key` | read | Check API key |
| `tickettailor_get_overview` | read | Box office overview |
| `tickettailor_list_events` | read | List events |
| `tickettailor_get_event` | read | Get an event |
| `tickettailor_list_event_series` | read | List event series |
| `tickettailor_list_event_series_overrides` | read | List event series overrides |
| `tickettailor_list_event_series_waitlist` | read | List event series waitlist |
| `tickettailor_list_orders` | read | List orders |
| `tickettailor_get_order` | read | Get an order |
| `tickettailor_list_issued_tickets` | read | List issued tickets |
| `tickettailor_list_check_ins` | read | List check-ins |
| `tickettailor_list_holds` | read | List holds |
| `tickettailor_list_membership_types` | read | List membership types |
| `tickettailor_list_issued_memberships` | read | List issued memberships |
| `tickettailor_list_discounts` | read | List discount codes |
| `tickettailor_list_vouchers` | read | List vouchers |
| `tickettailor_list_voucher_codes` | read | List voucher codes |
| `tickettailor_list_products` | read | List products |
| `tickettailor_list_checkout_forms` | read | List checkout forms |
| `tickettailor_list_stores` | read | List stores |
| `tickettailor_usage_status` | meta | Usage status (free-tier meter) |
| `tickettailor_request_feature` | meta | Request a missing feature |
| `tickettailor_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `tickettailor_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/ticket-tailor/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `tickettailor_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `tickettailor_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `tickettailor_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
