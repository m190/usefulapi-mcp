# Shipmondo MCP by usefulapi

Use your [Shipmondo](https://shipmondo.com) account from Claude, Cursor, or any MCP client. Read shipments, sales orders, carriers, pickups, balances and statistics, without booking or paying anything. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://shipmondo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://shipmondo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http shipmondo https://shipmondo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=shipmondo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fshipmondo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "shipmondo": {
      "url": "https://shipmondo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Shipmondo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/shipmondo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **API username** and an **API key** (create an API user under Settings → Integrations → API), and the **environment** (production or sandbox; use sandbox only with sandbox credentials). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `shipmondo_get_account` | read | Get account |
| `shipmondo_get_account_balance` | read | Get account balance |
| `shipmondo_list_ledger_entries` | read | List balance movements |
| `shipmondo_list_shipments` | read | List shipments |
| `shipmondo_get_shipment` | read | Get shipment |
| `shipmondo_get_shipment_statistics` | read | Get shipment statistics |
| `shipmondo_list_sales_orders` | read | List sales orders |
| `shipmondo_get_sales_order` | read | Get sales order |
| `shipmondo_list_carriers` | read | List carriers |
| `shipmondo_list_products` | read | List shipping products |
| `shipmondo_list_pickup_requests` | read | List pickup requests |
| `shipmondo_list_waybills` | read | List bulk waybills |
| `shipmondo_list_return_portals` | read | List return portals |
| `shipmondo_list_webhooks` | read | List webhooks |
| `shipmondo_usage_status` | meta | Usage status (free-tier meter) |
| `shipmondo_request_feature` | meta | Request a missing feature |
| `shipmondo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `shipmondo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/shipmondo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `shipmondo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `shipmondo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `shipmondo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
