# ZORT MCP by usefulapi

Use your [ZORT](https://www.zortout.com) account from Claude, Cursor, or any MCP client. Read products, stock, warehouses, contacts, orders, purchase orders and quotations, and increase or decrease stock in one warehouse. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://zort.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://zort.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http zort https://zort.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=zort&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fzort.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "zort": {
      "url": "https://zort.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ZORT credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/zort/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **ZORT store name**, **API key** and **API secret** (ZORT → Settings → Integration → ZORT Connect → ZORT API → Generate). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `zort_list_products` | read | List products |
| `zort_get_product` | read | Get product |
| `zort_list_warehouses` | read | List warehouses |
| `zort_list_contacts` | read | List contacts |
| `zort_get_contact` | read | Get contact |
| `zort_list_orders` | read | List orders |
| `zort_get_order` | read | Get order |
| `zort_list_purchase_orders` | read | List purchase orders |
| `zort_list_quotations` | read | List quotations |
| `zort_increase_stock` | **write** | Increase stock |
| `zort_decrease_stock` | **write** | Decrease stock |
| `zort_usage_status` | meta | Usage status (free-tier meter) |
| `zort_request_feature` | meta | Request a missing feature |
| `zort_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `zort_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/zort/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `zort_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `zort_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `zort_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
