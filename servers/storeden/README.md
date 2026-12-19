# Storeden MCP by usefulapi

Use your [Storeden](https://www.storeden.com) account from Claude, Cursor, or any MCP client. Read products, orders, customers, categories and stock, and update order status, order tags or stock counts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://storeden.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://storeden.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http storeden https://storeden.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=storeden&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fstoreden.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "storeden": {
      "url": "https://storeden.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Storeden credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/storeden/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Storeden key** and **exchange** string (back office → Remote Access). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `storeden_get_connection_health` | read | Get API connection health |
| `storeden_list_products` | read | List products |
| `storeden_get_product` | read | Get product |
| `storeden_list_orders` | read | List orders |
| `storeden_get_order` | read | Get order |
| `storeden_list_updated_orders` | read | List recently updated orders |
| `storeden_list_order_statuses` | read | List order statuses |
| `storeden_get_order_tracking` | read | Get order tracking |
| `storeden_list_customers` | read | List customers |
| `storeden_get_customer` | read | Get customer |
| `storeden_list_categories` | read | List categories |
| `storeden_get_category_tree` | read | Get category tree |
| `storeden_list_inventory` | read | List inventory |
| `storeden_get_product_inventory` | read | Get product inventory |
| `storeden_update_order_status` | **write** | Update order status |
| `storeden_add_order_tags` | **write** | Add tags to order |
| `storeden_set_inventory_quantity` | **write** | Set inventory quantity |
| `storeden_adjust_inventory_quantity` | **write** | Adjust inventory quantity |
| `storeden_usage_status` | meta | Usage status (free-tier meter) |
| `storeden_request_feature` | meta | Request a missing feature |
| `storeden_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `storeden_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/storeden/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `storeden_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `storeden_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `storeden_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
