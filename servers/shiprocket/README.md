# Shiprocket MCP by usefulapi

Use your [Shiprocket](https://www.shiprocket.in) account from Claude, Cursor, or any MCP client. Read orders, shipments, couriers, tracking and the wallet balance, and create or cancel orders and book couriers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://shiprocket.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://shiprocket.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http shiprocket https://shiprocket.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=shiprocket&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fshiprocket.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "shiprocket": {
      "url": "https://shiprocket.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Shiprocket credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/shiprocket/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Shiprocket API user email** and **API user password** (create the API user in Shiprocket under Settings → API → Add New API User). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `shiprocket_get_wallet_balance` | read | Get wallet balance |
| `shiprocket_list_pickup_locations` | read | List pickup locations |
| `shiprocket_list_channels` | read | List sales channels |
| `shiprocket_list_couriers` | read | List couriers |
| `shiprocket_list_orders` | read | List orders |
| `shiprocket_get_order` | read | Get an order |
| `shiprocket_list_shipments` | read | List shipments |
| `shiprocket_check_serviceability` | read | Check courier serviceability |
| `shiprocket_track_awb` | read | Track a shipment by AWB |
| `shiprocket_track_shipment` | read | Track a shipment by id |
| `shiprocket_create_order` | **write** | Create a custom order |
| `shiprocket_assign_awb` | **write** | Assign an AWB to a shipment |
| `shiprocket_cancel_orders` | **write** | Cancel orders |
| `shiprocket_usage_status` | meta | Usage status (free-tier meter) |
| `shiprocket_request_feature` | meta | Request a missing feature |
| `shiprocket_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `shiprocket_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/shiprocket/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `shiprocket_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `shiprocket_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `shiprocket_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
