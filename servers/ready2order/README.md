# ready2order MCP by usefulapi

Use your [ready2order](https://ready2order.com) account from Claude, Cursor, or any MCP client. It reads products, stock, bills, open table orders and customers, and it sets product stock levels. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://ready2order.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://ready2order.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http ready2order https://ready2order.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=ready2order&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fready2order.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "ready2order": {
      "url": "https://ready2order.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ready2order credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/ready2order/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **ready2order account token**, which you create through the ready2order developer token flow (see [the API docs](https://ready2order.com/api/doc)). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `ready2order_list_products` | read | List products |
| `ready2order_get_product` | read | Get product |
| `ready2order_get_product_stock` | read | Get product stock |
| `ready2order_get_product_stock_by_item_number` | read | Get product stock by item number |
| `ready2order_list_product_groups` | read | List product groups |
| `ready2order_list_invoices` | read | List bills (invoices) |
| `ready2order_get_invoice` | read | Get bill (invoice) |
| `ready2order_count_invoices` | read | Count bills |
| `ready2order_list_open_orders` | read | List open orders |
| `ready2order_list_tables` | read | List tables |
| `ready2order_list_table_areas` | read | List table areas |
| `ready2order_list_customers` | read | List customers |
| `ready2order_get_customer` | read | Get customer |
| `ready2order_list_customer_categories` | read | List customer categories |
| `ready2order_list_payment_methods` | read | List payment methods |
| `ready2order_list_vat_rates` | read | List VAT rates |
| `ready2order_list_discounts` | read | List discounts |
| `ready2order_get_daily_report_status` | read | Get daily report status |
| `ready2order_update_product_stock` | **write** | Update product stock |
| `ready2order_usage_status` | meta | Usage status (free-tier meter) |
| `ready2order_request_feature` | meta | Request a missing feature |
| `ready2order_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `ready2order_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/ready2order/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `ready2order_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `ready2order_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `ready2order_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
