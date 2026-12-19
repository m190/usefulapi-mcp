# EROAD MCP by usefulapi

Use your [EROAD](https://www.eroad.com) account from Claude, Cursor, or any MCP client. Read vehicles, positions, drivers and geofences, and, for North America accounts, summarize hours-of-service violations. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://eroad.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://eroad.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http eroad https://eroad.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=eroad&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Feroad.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "eroad": {
      "url": "https://eroad.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your EROAD credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/eroad/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **EROAD API key** and the **EROAD region** (MyEROAD → Administration → My Organization → Partner Gateways → Add; a Client Administrator is required). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `eroad_list_vehicles` | read | List vehicles |
| `eroad_list_vehicle_positions` | read | List current vehicle positions |
| `eroad_list_drivers` | read | List drivers |
| `eroad_list_geofences` | read | List geofences |
| `eroad_list_hos_violations` | read | List HOS violations |
| `eroad_hos_violations_report` | read | HOS violations report |
| `eroad_usage_status` | meta | Usage status (free-tier meter) |
| `eroad_request_feature` | meta | Request a missing feature |
| `eroad_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `eroad_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/eroad/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `eroad_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `eroad_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `eroad_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
