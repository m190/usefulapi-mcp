# SparkLayer MCP by usefulapi

Use your [SparkLayer](https://sparklayer.io) account from Claude, Cursor, or any MCP client. Read customers, companies, price lists, stock and orders, and update customers and stock levels. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sparklayer.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sparklayer.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sparklayer https://sparklayer.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sparklayer&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsparklayer.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sparklayer": {
      "url": "https://sparklayer.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your SparkLayer credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sparklayer/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Site ID**, **Client ID** and **Client secret** (shown when you create a key in SparkLayer Dashboard → Settings → API), and your **Environment** (Live, or Test for a test-mode key). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sparklayer_list_customer_roles` | read | List customer roles |
| `sparklayer_get_customer` | read | Get a customer |
| `sparklayer_upsert_customer` | **write** | Create or update a customer |
| `sparklayer_list_customer_addresses` | read | List a customer's addresses |
| `sparklayer_list_shopping_lists` | read | List shopping lists |
| `sparklayer_list_companies` | read | List companies |
| `sparklayer_get_company` | read | Get a company |
| `sparklayer_list_company_sections` | read | List a company's sections |
| `sparklayer_list_customer_groups` | read | List customer groups |
| `sparklayer_list_discounts` | read | List discounts |
| `sparklayer_get_discount` | read | Get a discount |
| `sparklayer_list_global_settings` | read | List global settings |
| `sparklayer_get_cart` | read | Get a cart |
| `sparklayer_list_shipping_methods` | read | List shipping methods |
| `sparklayer_list_price_lists` | read | List price lists |
| `sparklayer_get_price_list` | read | Get a price list |
| `sparklayer_list_price_list_prices` | read | List prices in a price list |
| `sparklayer_get_sku_prices` | read | Get prices for a SKU |
| `sparklayer_list_purchases` | read | List purchases |
| `sparklayer_get_purchase` | read | Get a purchase |
| `sparklayer_get_store_currency` | read | Get the store currency |
| `sparklayer_get_stock_levels` | read | Get stock levels for SKUs |
| `sparklayer_list_stock_locations` | read | List stock locations |
| `sparklayer_update_stock_levels` | **write** | Update stock levels |
| `sparklayer_get_sync_status` | read | Get a sync status |
| `sparklayer_usage_status` | meta | Usage status (free-tier meter) |
| `sparklayer_request_feature` | meta | Request a missing feature |
| `sparklayer_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sparklayer_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sparklayer/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sparklayer_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sparklayer_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sparklayer_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
