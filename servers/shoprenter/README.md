# Shoprenter MCP by usefulapi

Use your [Shoprenter](https://www.shoprenter.hu) account from Claude, Cursor, or any MCP client. Read products, categories, manufacturers, stock statuses, orders and customers of a Shoprenter web shop, with no write access. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://shoprenter.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://shoprenter.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http shoprenter https://shoprenter.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=shoprenter&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fshoprenter.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "shoprenter": {
      "url": "https://shoprenter.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Shoprenter credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/shoprenter/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **shop name** (the part before `.myshoprenter.hu`), and the **client ID** and **client secret** of an API client you create under Settings → API Settings. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `shoprenter_list_products` | read | List products |
| `shoprenter_get_product` | read | Get product |
| `shoprenter_list_product_descriptions` | read | List product texts |
| `shoprenter_update_product_price` | **write** | Change a product's net price |
| `shoprenter_list_product_specials` | read | List special (sale) prices |
| `shoprenter_update_product_special` | **write** | Change a special (sale) price |
| `shoprenter_update_product_description` | **write** | Change a product's texts |
| `shoprenter_list_categories` | read | List categories |
| `shoprenter_get_category` | read | Get category |
| `shoprenter_list_manufacturers` | read | List manufacturers |
| `shoprenter_list_stock_statuses` | read | List stock statuses |
| `shoprenter_list_orders` | read | List orders |
| `shoprenter_get_order` | read | Get order |
| `shoprenter_list_order_statuses` | read | List order statuses |
| `shoprenter_list_order_status_descriptions` | read | List order status names |
| `shoprenter_list_order_histories` | read | List order history |
| `shoprenter_list_customers` | read | List customers |
| `shoprenter_get_customer` | read | Get customer |
| `shoprenter_usage_status` | meta | Usage status (free-tier meter) |
| `shoprenter_request_feature` | meta | Request a missing feature |
| `shoprenter_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `shoprenter_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/shoprenter/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `shoprenter_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `shoprenter_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `shoprenter_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
