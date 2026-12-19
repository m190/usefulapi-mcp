# GoSweetSpot MCP by usefulapi

Use your [GoSweetSpot](https://www.gosweetspot.com) account from Claude, Cursor, or any MCP client. Read rates, orders, shipment status and address checks, and save orders or delete unprocessed shipments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://gosweetspot.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://gosweetspot.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http gosweetspot https://gosweetspot.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=gosweetspot&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fgosweetspot.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "gosweetspot": {
      "url": "https://gosweetspot.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your GoSweetSpot credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/gosweetspot/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **GoSweetSpot API key** and a **site number**. Create the key in GoSweetSpot under Administration → Integrations & Apps → API. The site number is the site this server acts for. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `gosweetspot_list_services` | read | List carriers and services |
| `gosweetspot_list_stock_sizes` | read | List stock sizes |
| `gosweetspot_list_printers` | read | List printers |
| `gosweetspot_list_customer_orders` | read | List customer orders |
| `gosweetspot_list_pending_orders` | read | List pending orders |
| `gosweetspot_get_order_status` | read | Get order status |
| `gosweetspot_list_shipments` | read | List shipments |
| `gosweetspot_get_shipment_status` | read | Get shipment status |
| `gosweetspot_get_rates` | read | Get shipping rates |
| `gosweetspot_validate_address` | read | Validate an address |
| `gosweetspot_save_customer_orders` | **write** | Save customer orders |
| `gosweetspot_delete_shipments` | **write** | Delete unprocessed shipments |
| `gosweetspot_usage_status` | meta | Usage status (free-tier meter) |
| `gosweetspot_request_feature` | meta | Request a missing feature |
| `gosweetspot_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `gosweetspot_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/gosweetspot/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `gosweetspot_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `gosweetspot_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `gosweetspot_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
