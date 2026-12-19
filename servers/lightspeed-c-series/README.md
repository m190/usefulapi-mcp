# Lightspeed eCom C-Series MCP by usefulapi

Use your [Lightspeed eCom C-Series](https://www.lightspeedhq.com) account from Claude, Cursor, or any MCP client. Read shop details, products, variants, orders, customers, shipments, invoices and categories, in read-only mode. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://lightspeed-c-series.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://lightspeed-c-series.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http lightspeed-c-series https://lightspeed-c-series.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=lightspeed-c-series&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Flightspeed-c-series.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "lightspeed-c-series": {
      "url": "https://lightspeed-c-series.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Lightspeed eCom C-Series credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/lightspeed-c-series/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **C-Series API key** and **API secret**, the **API cluster** (eu1 or us1) and an enabled two-letter **shop language**, such as en or nl (Settings → Store Settings → Developers → New API key). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `lightspeedcseries_get_shop` | read | Get shop |
| `lightspeedcseries_get_account` | read | Get account |
| `lightspeedcseries_get_permissions` | read | Get API permissions |
| `lightspeedcseries_get_rate_limit` | read | Get API rate limit |
| `lightspeedcseries_list_products` | read | List products |
| `lightspeedcseries_get_product` | read | Get product |
| `lightspeedcseries_list_variants` | read | List variants |
| `lightspeedcseries_get_variant` | read | Get product variant |
| `lightspeedcseries_list_orders` | read | List orders |
| `lightspeedcseries_get_order` | read | Get order |
| `lightspeedcseries_list_customers` | read | List customers |
| `lightspeedcseries_get_customer` | read | Get customer |
| `lightspeedcseries_list_shipments` | read | List shipments |
| `lightspeedcseries_get_shipment` | read | Get shipment |
| `lightspeedcseries_list_invoices` | read | List invoices |
| `lightspeedcseries_get_invoice` | read | Get invoice |
| `lightspeedcseries_list_categories` | read | List categories |
| `lightspeedcseries_get_category` | read | Get category |
| `lightspeedcseries_list_brands` | read | List brands |
| `lightspeedcseries_get_brand` | read | Get brand |
| `lightspeedcseries_list_order_products` | read | List order products |
| `lightspeedcseries_list_languages` | read | List shop languages |
| `lightspeedcseries_usage_status` | meta | Usage status (free-tier meter) |
| `lightspeedcseries_request_feature` | meta | Request a missing feature |
| `lightspeedcseries_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `lightspeedcseries_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/lightspeed-c-series/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `lightspeedcseries_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `lightspeedcseries_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `lightspeedcseries_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
