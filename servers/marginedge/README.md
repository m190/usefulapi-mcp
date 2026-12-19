# MarginEdge MCP by usefulapi

Use your [MarginEdge](https://www.marginedge.com) account from Claude, Cursor, or any MCP client. Read restaurant orders, products, recipes, inventories, vendor items and profit and loss reports. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://marginedge.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://marginedge.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http marginedge https://marginedge.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=marginedge&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmarginedge.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "marginedge": {
      "url": "https://marginedge.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your MarginEdge credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/marginedge/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **MarginEdge API key** (MarginEdge → Settings → Security → Create new API key; you need the Admin or Franchisee Admin role for the restaurants you want to read). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `marginedge_list_restaurant_units` | read | List restaurants |
| `marginedge_list_restaurant_unit_groups` | read | List restaurant groups |
| `marginedge_list_restaurant_unit_group_categories` | read | List restaurant group categories |
| `marginedge_list_orders` | read | List orders |
| `marginedge_get_order` | read | Get an order |
| `marginedge_list_products` | read | List products |
| `marginedge_get_product_units` | read | Get product units |
| `marginedge_get_product_price_history` | read | Get product price history |
| `marginedge_list_vendor_items_by_product` | read | List vendor items for a product |
| `marginedge_list_categories` | read | List categories |
| `marginedge_list_vendors` | read | List vendors |
| `marginedge_list_vendor_items` | read | List vendor items |
| `marginedge_list_vendor_item_packaging` | read | List vendor item packaging |
| `marginedge_list_count_sheets` | read | List count sheets |
| `marginedge_get_count_sheet` | read | Get a count sheet |
| `marginedge_list_inventories` | read | List inventories |
| `marginedge_get_inventory` | read | Get an inventory |
| `marginedge_list_inventory_section_items` | read | List inventory section items |
| `marginedge_list_recipe_types` | read | List recipe types |
| `marginedge_list_recipes` | read | List recipes |
| `marginedge_list_recipe_ingredients` | read | List recipe ingredients |
| `marginedge_list_recipe_conversions` | read | List recipe conversions |
| `marginedge_list_recipe_cost_histories` | read | List recipe cost histories |
| `marginedge_get_profit_and_loss_report` | read | Get profit and loss report |
| `marginedge_get_sales_report` | read | Get sales report |
| `marginedge_get_new_item_review` | read | Get new item review |
| `marginedge_usage_status` | meta | Usage status (free-tier meter) |
| `marginedge_request_feature` | meta | Request a missing feature |
| `marginedge_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `marginedge_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/marginedge/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `marginedge_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `marginedge_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `marginedge_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
