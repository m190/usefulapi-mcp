# Ordergroove MCP by usefulapi

Use your [Ordergroove](https://www.ordergroove.com) account from Claude, Cursor, or any MCP client. Read subscriptions, orders, products and customers, and change a next order date or skip one subscription on an order. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://ordergroove.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://ordergroove.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http ordergroove https://ordergroove.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=ordergroove&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fordergroove.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "ordergroove": {
      "url": "https://ordergroove.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Ordergroove credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/ordergroove/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Ordergroove API key** (from RC3 in the Ordergroove admin) and an **environment** (production or staging). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `ordergroove_list_customers` | read | List customers |
| `ordergroove_get_customer` | read | Get a customer |
| `ordergroove_list_subscriptions` | read | List subscriptions |
| `ordergroove_get_subscription` | read | Get a subscription |
| `ordergroove_list_orders` | read | List orders |
| `ordergroove_get_order` | read | Get an order |
| `ordergroove_list_items` | read | List order items |
| `ordergroove_list_products` | read | List products |
| `ordergroove_get_product` | read | Get a product |
| `ordergroove_list_cancellation_reasons` | read | List cancellation reasons |
| `ordergroove_change_next_order_date` | **write** | Change next order date |
| `ordergroove_skip_subscription_order` | **write** | Skip a subscription order |
| `ordergroove_usage_status` | meta | Usage status (free-tier meter) |
| `ordergroove_request_feature` | meta | Request a missing feature |
| `ordergroove_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `ordergroove_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/ordergroove/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `ordergroove_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `ordergroove_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `ordergroove_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
