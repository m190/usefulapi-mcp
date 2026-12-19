# Mondial Relay MCP by usefulapi

Use your [Mondial Relay](https://www.mondialrelay.com) account from Claude, Cursor, or any MCP client. Search and look up pickup points, track parcels by shipment number, and summarize pickup point coverage. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mondial-relay.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mondial-relay.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mondial-relay https://mondial-relay.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mondial-relay&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmondial-relay.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mondial-relay": {
      "url": "https://mondial-relay.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mondial Relay credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mondial-relay/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **merchant code (Enseigne)** and **API private key**, both found in Mondial Relay Connect under your profile's connection settings. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mondialrelay_search_pickup_points` | read | Search pickup points |
| `mondialrelay_get_pickup_point` | read | Get a pickup point |
| `mondialrelay_track_parcel` | read | Track a parcel |
| `mondialrelay_pickup_coverage_report` | read | Pickup coverage report |
| `mondialrelay_usage_status` | meta | Usage status (free-tier meter) |
| `mondialrelay_request_feature` | meta | Request a missing feature |
| `mondialrelay_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mondialrelay_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mondial-relay/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mondialrelay_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mondialrelay_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mondialrelay_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
