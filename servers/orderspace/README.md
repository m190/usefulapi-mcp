# Orderspace MCP by usefulapi

Use your [Orderspace](https://www.orderspace.com) account from Claude, Cursor, or any MCP client. It reads orders, customers, products, stock and invoices, and writes customers, orders, dispatches and stock levels. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://orderspace.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://orderspace.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http orderspace https://orderspace.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=orderspace&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Forderspace.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "orderspace": {
      "url": "https://orderspace.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Orderspace credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/orderspace/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Client ID** and **Client Secret** of an Orderspace Custom Integration (Orderspace admin → Integrations → Custom Integration). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `orderspace_list_customers` | read | List customers |
| `orderspace_get_customer` | read | Get customer |
| `orderspace_create_customer` | **write** | Create customer |
| `orderspace_update_customer` | **write** | Update customer |
| `orderspace_list_orders` | read | List orders |
| `orderspace_get_order` | read | Get order |
| `orderspace_create_order` | **write** | Create order |
| `orderspace_list_dispatches` | read | List dispatches |
| `orderspace_get_dispatch` | read | Get dispatch |
| `orderspace_create_dispatch` | **write** | Create dispatch |
| `orderspace_list_products` | read | List products |
| `orderspace_get_product` | read | Get product |
| `orderspace_list_inventory_levels` | read | List inventory levels |
| `orderspace_update_inventory_levels` | **write** | Update inventory levels |
| `orderspace_list_invoices` | read | List invoices |
| `orderspace_get_invoice` | read | Get invoice |
| `orderspace_list_categories` | read | List categories |
| `orderspace_get_category` | read | Get category |
| `orderspace_list_customer_groups` | read | List customer groups |
| `orderspace_list_price_lists` | read | List price lists |
| `orderspace_list_payment_terms` | read | List payment terms |
| `orderspace_list_tax_rates` | read | List tax rates |
| `orderspace_list_preorder_windows` | read | List preorder windows |
| `orderspace_get_price_list` | read | Get price list |
| `orderspace_usage_status` | meta | Usage status (free-tier meter) |
| `orderspace_request_feature` | meta | Request a missing feature |
| `orderspace_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `orderspace_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/orderspace/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `orderspace_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `orderspace_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `orderspace_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
