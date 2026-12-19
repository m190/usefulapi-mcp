# Noona MCP by usefulapi

Use your [Noona](https://noona.app/hq) account from Claude, Cursor, or any MCP client. Read appointments, customers, staff, services, products, payments, vouchers and webhooks, without making changes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://noona.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://noona.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http noona https://noona.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=noona&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fnoona.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "noona": {
      "url": "https://noona.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you enter your own Noona app's client ID and secret, then sign in with your Noona account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/noona/

<!-- connect:end (generated above, edit below) -->

On first connect you enter your Noona app's client ID and secret, then sign in to Noona and approve access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `noona_get_user` | read | Get the signed-in user |
| `noona_list_events` | read | List events |
| `noona_get_event` | read | Get an event |
| `noona_list_customers` | read | List customers |
| `noona_get_customer` | read | Get a customer |
| `noona_list_employees` | read | List employees |
| `noona_get_employee` | read | Get an employee |
| `noona_list_event_types` | read | List event types |
| `noona_get_event_type` | read | Get an event type |
| `noona_list_products` | read | List products |
| `noona_get_product` | read | Get a product |
| `noona_list_transactions` | read | List transactions |
| `noona_get_transaction` | read | Get a transaction |
| `noona_list_vouchers` | read | List vouchers |
| `noona_get_voucher` | read | Get a voucher |
| `noona_list_webhooks` | read | List webhooks |
| `noona_usage_status` | meta | Usage status (free-tier meter) |
| `noona_request_feature` | meta | Request a missing feature |
| `noona_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `noona_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/noona/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `noona_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `noona_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `noona_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
