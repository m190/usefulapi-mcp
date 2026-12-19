# BaseLinker MCP by usefulapi

Use your [BaseLinker](https://baselinker.com) account from Claude, Cursor, or any MCP client. Read orders, shipments, invoices, catalogs and stock, and change order statuses, order fields and stock levels. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://baselinker.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://baselinker.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http baselinker https://baselinker.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=baselinker&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbaselinker.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "baselinker": {
      "url": "https://baselinker.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your BaseLinker credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/baselinker/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **BaseLinker API token** (BaseLinker panel: My account → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `baselinker_list_inventories` | read | List catalogs |
| `baselinker_list_order_statuses` | read | List order statuses |
| `baselinker_list_order_sources` | read | List order sources |
| `baselinker_list_orders` | read | List orders |
| `baselinker_get_order_payments` | read | Get order payments |
| `baselinker_get_order_packages` | read | Get order shipments |
| `baselinker_list_order_events` | read | List order events |
| `baselinker_list_invoices` | read | List invoices |
| `baselinker_list_warehouses` | read | List warehouses |
| `baselinker_list_inventory_products` | read | List catalog products |
| `baselinker_get_inventory_products` | read | Get catalog product details |
| `baselinker_get_inventory_product_stock` | read | Get catalog stock |
| `baselinker_set_order_status` | **write** | Set order status |
| `baselinker_set_order_fields` | **write** | Edit order fields |
| `baselinker_update_inventory_stock` | **write** | Set catalog stock |
| `baselinker_usage_status` | meta | Usage status (free-tier meter) |
| `baselinker_request_feature` | meta | Request a missing feature |
| `baselinker_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `baselinker_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/baselinker/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `baselinker_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `baselinker_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `baselinker_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
