# apaleo MCP by usefulapi

Use your [apaleo](https://apaleo.com) account from Claude, Cursor, or any MCP client. Read properties, reservations, availability, rate plans, folios and invoices. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://apaleo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://apaleo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http apaleo https://apaleo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=apaleo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapaleo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "apaleo": {
      "url": "https://apaleo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your apaleo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/apaleo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **apaleo client id** and **client secret**, from a simple client you create under Apps → Connected apps. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `apaleo_list_properties` | read | List properties |
| `apaleo_get_property` | read | Get a property |
| `apaleo_list_unit_groups` | read | List unit groups |
| `apaleo_list_units` | read | List units |
| `apaleo_check_availability` | read | Check availability |
| `apaleo_list_rate_plans` | read | List rate plans |
| `apaleo_list_reservations` | read | List reservations |
| `apaleo_get_reservation` | read | Get a reservation |
| `apaleo_get_booking` | read | Get a booking |
| `apaleo_list_folios` | read | List folios |
| `apaleo_get_folio` | read | Get a folio |
| `apaleo_list_folio_payments` | read | List folio payments |
| `apaleo_list_invoices` | read | List invoices |
| `apaleo_get_invoice` | read | Get an invoice |
| `apaleo_usage_status` | meta | Usage status (free-tier meter) |
| `apaleo_request_feature` | meta | Request a missing feature |
| `apaleo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `apaleo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/apaleo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `apaleo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `apaleo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `apaleo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
