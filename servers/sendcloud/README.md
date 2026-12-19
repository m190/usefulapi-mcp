# Sendcloud MCP by usefulapi

Use your [Sendcloud](https://www.sendcloud.com) account from Claude, Cursor, or any MCP client. It reads shipments, parcels, tracking, orders, returns and service points, and makes no changes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sendcloud.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sendcloud.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sendcloud https://sendcloud.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sendcloud&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsendcloud.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sendcloud": {
      "url": "https://sendcloud.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Sendcloud credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sendcloud/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Sendcloud Public key** and a **Sendcloud Private key**, both from Settings → Integrations in Sendcloud. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sendcloud_get_organization` | read | Get organization |
| `sendcloud_list_shipments` | read | List shipments |
| `sendcloud_get_shipment` | read | Get shipment |
| `sendcloud_track_parcel` | read | Track parcel |
| `sendcloud_list_parcel_statuses` | read | List parcel statuses |
| `sendcloud_list_orders` | read | List orders |
| `sendcloud_get_order` | read | Get order |
| `sendcloud_list_returns` | read | List returns |
| `sendcloud_get_return` | read | Get return |
| `sendcloud_list_sender_addresses` | read | List sender addresses |
| `sendcloud_list_brands` | read | List brands |
| `sendcloud_list_pickups` | read | List pickups |
| `sendcloud_list_invoices` | read | List invoices |
| `sendcloud_list_service_points` | read | List service points |
| `sendcloud_list_events` | read | List events |
| `sendcloud_usage_status` | meta | Usage status (free-tier meter) |
| `sendcloud_request_feature` | meta | Request a missing feature |
| `sendcloud_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sendcloud_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sendcloud/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sendcloud_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sendcloud_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sendcloud_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
