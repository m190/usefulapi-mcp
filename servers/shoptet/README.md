# Shoptet MCP by usefulapi

Use your [Shoptet](https://www.shoptet.com) account from Claude, Cursor, or any MCP client. Reads orders, products, customers, stock and sales of one e-shop, and changes the status of one order. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://shoptet.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://shoptet.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http shoptet https://shoptet.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=shoptet&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fshoptet.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "shoptet": {
      "url": "https://shoptet.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Shoptet credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/shoptet/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Shoptet private API token** (Connections → Private API in your e-shop administration; Shoptet Premium only). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `shoptet_get_eshop` | read | Get e-shop information |
| `shoptet_list_orders` | read | List orders |
| `shoptet_get_order` | read | Get an order |
| `shoptet_list_order_statuses` | read | List order statuses |
| `shoptet_list_products` | read | List products |
| `shoptet_get_product` | read | Get a product |
| `shoptet_list_customers` | read | List customers |
| `shoptet_get_customer` | read | Get a customer |
| `shoptet_list_stocks` | read | List stocks |
| `shoptet_update_order_status` | **write** | Change one order's status |
| `shoptet_sales_report` | read | Sales report |
| `shoptet_usage_status` | meta | Usage status (free-tier meter) |
| `shoptet_request_feature` | meta | Request a missing feature |
| `shoptet_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `shoptet_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/shoptet/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `shoptet_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `shoptet_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `shoptet_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
