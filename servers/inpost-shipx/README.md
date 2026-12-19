# InPost ShipX MCP by usefulapi

Use your [InPost](https://inpost.pl) account from Claude, Cursor, or any MCP client. Read your shipments, tracking history, shipment statuses and courier pickup orders. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://inpost-shipx.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://inpost-shipx.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http inpost-shipx https://inpost-shipx.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=inpost-shipx&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Finpost-shipx.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "inpost-shipx": {
      "url": "https://inpost-shipx.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your InPost ShipX credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/inpost-shipx/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **ShipX API token** and an **Organisation ID**, both in Parcel Manager under My Account → API. The organisation ID is the number shown next to the token. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `inpost_list_organizations` | read | List organisations |
| `inpost_get_organization` | read | Get an organisation |
| `inpost_list_shipments` | read | List shipments |
| `inpost_track_shipment` | read | Track a shipment |
| `inpost_list_statuses` | read | List shipment statuses |
| `inpost_list_dispatch_orders` | read | List dispatch orders |
| `inpost_get_dispatch_order` | read | Get a dispatch order |
| `inpost_usage_status` | meta | Usage status (free-tier meter) |
| `inpost_request_feature` | meta | Request a missing feature |
| `inpost_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `inpost_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/inpost-shipx/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `inpost_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `inpost_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `inpost_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
