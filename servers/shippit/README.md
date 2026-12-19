# Shippit MCP by usefulapi

Get Shippit quotes, track and manage orders; create, label, book and cancel shipments on approval.

**Live endpoint:** `https://shippit.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/shippit

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://shippit.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http shippit https://shippit.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=shippit&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fshippit.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "shippit": {
      "url": "https://shippit.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Shippit credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/shippit/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your Shippit **API key** and choose the environment (production or staging).

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `shippit_get_merchant` | read | Get merchant account |
| `shippit_get_operating_hours` | read | Get store operating hours |
| `shippit_list_webhooks` | read | List webhooks |
| `shippit_get_quotes` | read | Get shipping quotes |
| `shippit_estimate_delivery_dates` | read | Estimate delivery dates |
| `shippit_get_order` | read | Get order |
| `shippit_get_tracking` | read | Get order tracking |
| `shippit_get_manifest_document` | read | Get manifest document |
| `shippit_create_order` | **write** | Create order |
| `shippit_label_order` | **write** | Label order |
| `shippit_book_orders` | **write** | Book orders with carriers |
| `shippit_cancel_order` | **write** | Cancel order |
| `shippit_usage_status` | meta | Usage status (free-tier meter) |
| `shippit_request_feature` | meta | Request a missing feature |
| `shippit_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `shippit_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/shippit/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `shippit_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `shippit_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `shippit_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Shippit.
