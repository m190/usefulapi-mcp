# Sumtracker MCP by usefulapi

Use your [Sumtracker](https://www.sumtracker.com) account from Claude, Cursor, or any MCP client. Read stock levels, products, bundles, purchase orders, suppliers and stock adjustments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sumtracker.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sumtracker.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sumtracker https://sumtracker.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sumtracker&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsumtracker.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sumtracker": {
      "url": "https://sumtracker.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Sumtracker credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sumtracker/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Sumtracker API key**, which you create in your Sumtracker account. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sumtracker_list_products` | read | List products |
| `sumtracker_list_bundle_components` | read | List bundle components |
| `sumtracker_list_stock_levels` | read | List stock levels |
| `sumtracker_list_bundle_stock_levels` | read | List bundle stock levels |
| `sumtracker_list_stock_adjustments` | read | List stock adjustments |
| `sumtracker_list_stock_adjustment_lines` | read | List stock adjustment lines |
| `sumtracker_list_purchase_orders` | read | List purchase orders |
| `sumtracker_get_purchase_order` | read | Get purchase order |
| `sumtracker_list_purchase_order_lines` | read | List purchase order lines |
| `sumtracker_list_suppliers` | read | List suppliers |
| `sumtracker_get_supplier` | read | Get supplier |
| `sumtracker_list_warehouses` | read | List warehouses |
| `sumtracker_list_taxes` | read | List taxes |
| `sumtracker_usage_status` | meta | Usage status (free-tier meter) |
| `sumtracker_request_feature` | meta | Request a missing feature |
| `sumtracker_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sumtracker_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sumtracker/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sumtracker_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sumtracker_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sumtracker_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
