# ShippyPro MCP by usefulapi

Use your [ShippyPro](https://www.shippypro.com) account from Claude, Cursor, or any MCP client. Quote carrier rates, track parcels, read orders and reports, and buy or void labels. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://shippypro.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://shippypro.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http shippypro https://shippypro.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=shippypro&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fshippypro.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "shippypro": {
      "url": "https://shippypro.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ShippyPro credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/shippypro/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **ShippyPro API key** (ShippyPro → Settings → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `shippypro_ping` | read | Check connection |
| `shippypro_list_carriers` | read | List carriers |
| `shippypro_get_carrier_options` | read | Get carrier options |
| `shippypro_list_carrier_package_types` | read | List carrier package types |
| `shippypro_list_marketplaces` | read | List marketplaces |
| `shippypro_get_rates` | read | Get shipping rates |
| `shippypro_check_address` | read | Check address |
| `shippypro_is_residential_address` | read | Is residential address |
| `shippypro_get_dropoff_points` | read | Find drop-off points |
| `shippypro_get_tracking` | read | Get tracking |
| `shippypro_get_order` | read | Get order |
| `shippypro_get_label_url` | read | Get label URL |
| `shippypro_list_pending_orders` | read | List pending orders |
| `shippypro_list_shipped_orders` | read | List shipped orders |
| `shippypro_get_shipments_report` | read | Shipments report |
| `shippypro_get_returns_report` | read | Returns report |
| `shippypro_get_detailed_pricing` | read | Get detailed pricing |
| `shippypro_list_pickups` | read | List pickups |
| `shippypro_ship` | **write** | Buy a shipping label |
| `shippypro_void_shipments` | **write** | Void shipments |
| `shippypro_delete_pending_order` | **write** | Delete pending order |
| `shippypro_cancel_pickup` | **write** | Cancel pickup |
| `shippypro_usage_status` | meta | Usage status (free-tier meter) |
| `shippypro_request_feature` | meta | Request a missing feature |
| `shippypro_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `shippypro_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/shippypro/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `shippypro_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `shippypro_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `shippypro_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
