# Skio MCP by usefulapi

Use your [Skio](https://skio.com) account from Claude, Cursor, or any MCP client. Read subscriptions, orders, customers, credit balances and products, and pause, resume, cancel or annotate subscriptions, or move the next billing date. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://skio.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://skio.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http skio https://skio.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=skio&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fskio.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "skio": {
      "url": "https://skio.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Skio credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/skio/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Skio store API token** (API & Integrations → API in Skio; Skio shows it only once). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `skio_list_subscriptions` | read | List subscriptions |
| `skio_get_subscription` | read | Get a subscription |
| `skio_list_orders` | read | List orders |
| `skio_list_customers` | read | List customers |
| `skio_get_customer_credit_balance` | read | Get customer credit balance |
| `skio_list_products` | read | List products |
| `skio_get_product` | read | Get a product |
| `skio_pause_subscription` | **write** | Pause a subscription |
| `skio_resume_subscription` | **write** | Resume a subscription |
| `skio_skip_next_order` | **write** | Skip the next order |
| `skio_cancel_customer_subscription` | **write** | Cancel a subscription |
| `skio_reactivate_subscription` | **write** | Reactivate a subscription |
| `skio_update_subscription_note` | **write** | Update a subscription note |
| `skio_usage_status` | meta | Usage status (free-tier meter) |
| `skio_request_feature` | meta | Request a missing feature |
| `skio_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `skio_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/skio/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `skio_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `skio_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `skio_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
