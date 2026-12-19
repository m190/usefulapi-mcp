# Stallion Express MCP by usefulapi

Use your [Stallion Express](https://stallion.ca) account from Claude, Cursor, or any MCP client. Quote rates, buy shipping labels, track parcels, manage orders, and read your box presets and credit balance. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://stallion-express.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://stallion-express.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http stallion-express https://stallion-express.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=stallion-express&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fstallion-express.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "stallion-express": {
      "url": "https://stallion-express.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Stallion Express credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/stallion-express/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Stallion Express API token** (Stallion → Settings → Integrations → API; tick only the scopes you need) and an **Environment** (Production or Sandbox). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `stallion_list_shipments` | read | List shipments |
| `stallion_get_shipment` | read | Get shipment |
| `stallion_create_shipment` | **write** | Create draft shipment |
| `stallion_void_shipment` | **write** | Void shipment |
| `stallion_get_shipment_rates` | read | Get rates for a shipment |
| `stallion_quote_rates` | read | Quote rates from shipment details |
| `stallion_estimate_rates` | read | Estimate rates from a postal code |
| `stallion_buy_label` | **write** | Buy label for a shipment |
| `stallion_create_label` | **write** | Create shipment and buy label |
| `stallion_get_label` | read | Get purchased label |
| `stallion_schedule_pickup` | **write** | Schedule carrier pickup |
| `stallion_cancel_pickup` | **write** | Cancel carrier pickup |
| `stallion_get_tracking` | read | Get tracking |
| `stallion_list_orders` | read | List orders |
| `stallion_get_order` | read | Get order |
| `stallion_create_order` | **write** | Create order |
| `stallion_update_order` | **write** | Update order |
| `stallion_delete_order` | **write** | Delete order |
| `stallion_list_products` | read | List products |
| `stallion_get_product` | read | Get product |
| `stallion_create_product` | **write** | Create product |
| `stallion_update_product` | **write** | Update product |
| `stallion_validate_address` | read | Validate address |
| `stallion_list_postage_types` | read | List postage types |
| `stallion_list_locations` | read | List drop-off locations |
| `stallion_list_boxes` | read | List box presets |
| `stallion_get_credit_balance` | read | Get credit balance |
| `stallion_list_transactions` | read | List transactions |
| `stallion_usage_status` | meta | Usage status (free-tier meter) |
| `stallion_request_feature` | meta | Request a missing feature |
| `stallion_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `stallion_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/stallion-express/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `stallion_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `stallion_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `stallion_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
