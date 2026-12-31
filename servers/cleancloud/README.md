# CleanCloud MCP by usefulapi

Use your [CleanCloud](https://cleancloudapp.com) account from Claude, Cursor, or any MCP client. Read orders, garments, customers, invoices and store metrics, and change orders, garments and customers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://cleancloud.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://cleancloud.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http cleancloud https://cleancloud.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=cleancloud&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcleancloud.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "cleancloud": {
      "url": "https://cleancloud.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your CleanCloud credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/cleancloud/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **CleanCloud store API key** (More → Store Settings → Developer → API, then Reveal; the API needs a Grow or Grow+ plan). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `cleancloud_get_price_lists` | read | List price lists |
| `cleancloud_get_products` | read | List products |
| `cleancloud_get_inventory` | read | List inventory |
| `cleancloud_get_business_accounts` | read | List business accounts |
| `cleancloud_get_customer` | read | Get customer |
| `cleancloud_get_subscription` | read | Get customer subscription |
| `cleancloud_get_pickups` | read | List repeat pickups |
| `cleancloud_get_messages` | read | List customer messages |
| `cleancloud_get_orders` | read | List or get orders |
| `cleancloud_get_garments` | read | List garments in order |
| `cleancloud_get_garment` | read | Get garment by barcode |
| `cleancloud_get_invoices` | read | List invoices |
| `cleancloud_get_payments` | read | List payments |
| `cleancloud_get_pickup_dates` | read | List pickup dates for a route |
| `cleancloud_get_pickup_slots` | read | List pickup slots for a route day |
| `cleancloud_get_route` | read | Find route for a location |
| `cleancloud_get_summary_metrics` | read | Get summary metrics for a date range |
| `cleancloud_add_customer` | **write** | Create customer |
| `cleancloud_update_customer` | **write** | Update customer |
| `cleancloud_update_order` | **write** | Update order status, stage, notes or times |
| `cleancloud_update_garment` | **write** | Update garment details |
| `cleancloud_usage_status` | meta | Usage status (free-tier meter) |
| `cleancloud_request_feature` | meta | Request a missing feature |
| `cleancloud_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `cleancloud_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/cleancloud/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `cleancloud_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `cleancloud_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `cleancloud_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
