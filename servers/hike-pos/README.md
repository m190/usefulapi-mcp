# Hike POS MCP by usefulapi

Use your [Hike](https://hikeup.com) account from Claude, Cursor, or any MCP client. Read sales, products, stock per outlet, customers and register closures, and create new customers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://hike-pos.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hike-pos.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hike-pos https://hike-pos.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hike-pos&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhike-pos.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hike-pos": {
      "url": "https://hike-pos.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you enter your own Hike POS app's client ID and secret, then sign in with your Hike POS account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hike-pos/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **your Hike app App Id and App Secret** (from your app in the Hike developer portal at developer.hikeup.com). Then a store admin approves access in Hike. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hike_get_store_settings` | read | Get store settings |
| `hike_list_outlets` | read | List outlets |
| `hike_get_outlet` | read | Get an outlet |
| `hike_list_registers` | read | List registers |
| `hike_list_users` | read | List users |
| `hike_get_user` | read | Get a user |
| `hike_list_products` | read | List products |
| `hike_get_product` | read | Get a product |
| `hike_get_product_by_sku` | read | Get a product by SKU |
| `hike_get_product_outlet_stock` | read | Get a product's price and stock at an outlet |
| `hike_list_brands` | read | List brands |
| `hike_list_product_types` | read | List product types |
| `hike_list_product_tags` | read | List product tags |
| `hike_list_suppliers` | read | List suppliers |
| `hike_get_supplier` | read | Get a supplier |
| `hike_list_customers` | read | List customers |
| `hike_get_customer` | read | Get a customer |
| `hike_list_customer_groups` | read | List customer groups |
| `hike_list_sales` | read | List sales |
| `hike_get_sale` | read | Get a sale |
| `hike_list_purchase_orders` | read | List purchase orders |
| `hike_get_purchase_order` | read | Get a purchase order |
| `hike_list_transfers` | read | List stock transfers |
| `hike_get_transfer` | read | Get a stock transfer |
| `hike_list_stocktakes` | read | List stocktakes |
| `hike_list_register_closures` | read | List register closures |
| `hike_get_register_closure` | read | Get a register closure |
| `hike_list_payment_types` | read | List payment types |
| `hike_list_taxes` | read | List taxes |
| `hike_get_gift_card_by_number` | read | Get a gift card by number |
| `hike_create_customer` | **write** | Create a customer |
| `hike_usage_status` | meta | Usage status (free-tier meter) |
| `hike_request_feature` | meta | Request a missing feature |
| `hike_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hike_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hike-pos/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hike_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hike_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hike_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
