# Lightspeed Retail (R-Series) MCP by usefulapi

Work with your [Lightspeed Retail (R-Series)](https://www.lightspeedhq.com/pos/retail/) store from Claude, Cursor, or any MCP client — look up items, stock per shop, sales, customers, vendors, purchase orders and employees; create customers, edit items and set stock levels. Hosted, no local
install: connect with your Lightspeed Retail account over OAuth.

**Live endpoint:** `https://lightspeed-r-series.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/lightspeed-r-series

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://lightspeed-r-series.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http lightspeed-r-series https://lightspeed-r-series.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=lightspeed-r-series&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Flightspeed-r-series.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "lightspeed-r-series": {
      "url": "https://lightspeed-r-series.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Lightspeed Retail (R-Series) account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/lightspeed-r-series/

<!-- connect:end (generated above, edit below) -->

On first connect you'll be sent to Lightspeed to sign in and approve access; no API keys to paste.
The server can do only what the Lightspeed employee who signs in is allowed to do, and you can revoke
access any time from your Lightspeed Retail account settings. One subscription covers one store account.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `lightspeedrseries_get_account` | read | Get account |
| `lightspeedrseries_list_shops` | read | List shops |
| `lightspeedrseries_list_items` | read | List items |
| `lightspeedrseries_get_item` | read | Get an item |
| `lightspeedrseries_list_inventory` | read | List inventory levels |
| `lightspeedrseries_list_inventory_log` | read | List inventory history |
| `lightspeedrseries_list_categories` | read | List categories |
| `lightspeedrseries_list_sales` | read | List sales |
| `lightspeedrseries_get_sale` | read | Get a sale |
| `lightspeedrseries_inventory_health_report` | read | Inventory health: dead stock and reorder list |
| `lightspeedrseries_sales_by_category` | read | Sales by category report |
| `lightspeedrseries_list_workorders` | read | List work orders |
| `lightspeedrseries_list_workorder_statuses` | read | List work order statuses |
| `lightspeedrseries_list_customers` | read | List customers |
| `lightspeedrseries_get_customer` | read | Get a customer |
| `lightspeedrseries_list_vendors` | read | List vendors |
| `lightspeedrseries_list_purchase_orders` | read | List purchase orders |
| `lightspeedrseries_get_purchase_order` | read | Get a purchase order |
| `lightspeedrseries_list_employees` | read | List employees |
| `lightspeedrseries_list_quotes` | read | List quotes |
| `lightspeedrseries_get_quote` | read | Get a quote |
| `lightspeedrseries_list_employee_hours` | read | List employee hours |
| `lightspeedrseries_list_registers` | read | List registers |
| `lightspeedrseries_list_payment_types` | read | List payment types |
| `lightspeedrseries_get_credit_account` | read | Get a credit account |
| `lightspeedrseries_accounting_report` | read | Accounting report by day |
| `lightspeedrseries_create_customer` | **write** | Create a customer |
| `lightspeedrseries_create_item` | **write** | Create a catalog item |
| `lightspeedrseries_create_workorder` | **write** | Create a service work order |
| `lightspeedrseries_update_item` | **write** | Update an item |
| `lightspeedrseries_update_item_tags` | **write** | Add or remove item tags |
| `lightspeedrseries_update_stock` | **write** | Set stock level |
| `lightspeedrseries_update_customer` | **write** | Update a customer |
| `lightspeedrseries_update_workorder` | **write** | Update a work order |
| `lightspeedrseries_usage_status` | meta | Usage status (free-tier meter) |
| `lightspeedrseries_request_feature` | meta | Request a missing feature |
| `lightspeedrseries_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `lightspeedrseries_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per store account) | 10,000 tool calls / month |
| **Pro+** (per store account) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/lightspeed-r-series/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `lightspeedrseries_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `lightspeedrseries_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `lightspeedrseries_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). This repo contains documentation only; the server is hosted.
