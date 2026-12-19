# Ukrposhta MCP by usefulapi

Use your [Ukrposhta](https://www.ukrposhta.ua) account from Claude, Cursor, or any MCP client. Read postal routes, clients and shipment details, and create domestic shipments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://ukrposhta.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://ukrposhta.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http ukrposhta https://ukrposhta.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=ukrposhta&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fukrposhta.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "ukrposhta": {
      "url": "https://ukrposhta.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Ukrposhta credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/ukrposhta/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Production eCom bearer** (issued under your signed Ukrposhta contract) and a **Counterparty user token** (the paired token for the same account). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `ukrposhta_check_address_route` | read | Check a postal route |
| `ukrposhta_list_clients` | read | List shipping clients |
| `ukrposhta_get_client` | read | Get a shipping client |
| `ukrposhta_get_shipment` | read | Get a shipment |
| `ukrposhta_get_shipment_status` | read | Get shipment status |
| `ukrposhta_create_shipment` | **write** | Create one shipment |
| `ukrposhta_shipment_group_report` | read | Shipment group cost and status report |
| `ukrposhta_usage_status` | meta | Usage status (free-tier meter) |
| `ukrposhta_request_feature` | meta | Request a missing feature |
| `ukrposhta_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `ukrposhta_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/ukrposhta/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `ukrposhta_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `ukrposhta_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `ukrposhta_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
