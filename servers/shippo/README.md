# Shippo MCP by usefulapi

Use your [Shippo](https://goshippo.com) account from Claude, Cursor, or any MCP client. Compare carrier rates, buy shipping labels, track parcels, validate addresses and request refunds. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://shippo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://shippo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http shippo https://shippo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=shippo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fshippo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "shippo": {
      "url": "https://shippo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Shippo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/shippo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Shippo API token** (Shippo → API settings; a shippo_test_ token makes test labels only, and a shippo_live_ token buys real labels). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `shippo_list_shipments` | read | List shipments |
| `shippo_get_shipment` | read | Get a shipment |
| `shippo_list_shipment_rates` | read | List shipment rates |
| `shippo_get_rate` | read | Get a rate |
| `shippo_list_transactions` | read | List shipping labels |
| `shippo_get_transaction` | read | Get a shipping label |
| `shippo_list_refunds` | read | List refunds |
| `shippo_get_refund` | read | Get a refund |
| `shippo_get_tracking_status` | read | Get tracking status |
| `shippo_list_addresses` | read | List addresses |
| `shippo_get_address` | read | Get an address |
| `shippo_validate_address` | read | Validate an address |
| `shippo_list_parcels` | read | List parcels |
| `shippo_get_parcel` | read | Get a parcel |
| `shippo_list_carrier_accounts` | read | List carrier accounts |
| `shippo_get_carrier_account` | read | Get a carrier account |
| `shippo_list_orders` | read | List orders |
| `shippo_get_order` | read | Get an order |
| `shippo_list_manifests` | read | List manifests |
| `shippo_list_webhooks` | read | List webhooks |
| `shippo_list_carrier_parcel_templates` | read | List carrier parcel templates |
| `shippo_create_address` | **write** | WRITE: create an address |
| `shippo_create_shipment` | **write** | WRITE: create a shipment (get rates) |
| `shippo_create_transaction` | **write** | WRITE: buy a shipping label (billable) |
| `shippo_create_refund` | **write** | WRITE: request a postage refund |
| `shippo_usage_status` | meta | Usage status (free-tier meter) |
| `shippo_request_feature` | meta | Request a missing feature |
| `shippo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `shippo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/shippo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `shippo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `shippo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `shippo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
