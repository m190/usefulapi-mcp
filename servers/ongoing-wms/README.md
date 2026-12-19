# Ongoing WMS MCP by usefulapi

Use your [Ongoing WMS](https://ongoingwarehouse.com/) account from Claude, Cursor, or any MCP client. Read stock, articles, orders, purchase and return orders and stock movements, and set the remark of an order. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://ongoing-wms.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://ongoing-wms.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http ongoing-wms https://ongoing-wms.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=ongoing-wms&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fongoing-wms.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "ongoing-wms": {
      "url": "https://ongoing-wms.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Ongoing WMS credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/ongoing-wms/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **a warehouse name** (the name in your Ongoing WMS address), **an API server** (`api` for production, `wms1` for demo systems) and **an API user name and password** (your administrator creates the API user under Administration > API for goods owners). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `ongoingwms_list_goods_owners` | read | List goods owners |
| `ongoingwms_get_goods_owner` | read | Get a goods owner |
| `ongoingwms_list_warehouses` | read | List warehouses |
| `ongoingwms_list_articles` | read | List articles |
| `ongoingwms_get_article` | read | Get an article |
| `ongoingwms_get_inventory_per_warehouse` | read | Get stock per warehouse |
| `ongoingwms_get_historical_inventory` | read | Get historical stock |
| `ongoingwms_list_article_items` | read | List article items |
| `ongoingwms_list_orders` | read | List orders |
| `ongoingwms_get_order` | read | Get an order |
| `ongoingwms_list_purchase_orders` | read | List purchase orders |
| `ongoingwms_get_purchase_order` | read | Get a purchase order |
| `ongoingwms_list_return_orders` | read | List return orders |
| `ongoingwms_get_return_order` | read | Get a return order |
| `ongoingwms_list_movements` | read | List stock movements |
| `ongoingwms_update_order_remark` | **write** | Set an order remark |
| `ongoingwms_usage_status` | meta | Usage status (free-tier meter) |
| `ongoingwms_request_feature` | meta | Request a missing feature |
| `ongoingwms_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `ongoingwms_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/ongoing-wms/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `ongoingwms_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `ongoingwms_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `ongoingwms_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
