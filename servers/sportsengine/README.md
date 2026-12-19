# SportsEngine MCP by usefulapi

Use your [SportsEngine](https://www.sportsengine.com) account from Claude, Cursor, or any MCP client. Read organizations, teams, rosters, events and registrations, and update event details or scores. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sportsengine.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sportsengine.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sportsengine https://sportsengine.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sportsengine&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsportsengine.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sportsengine": {
      "url": "https://sportsengine.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you enter your own SportsEngine app's client ID and secret, then sign in with your SportsEngine account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sportsengine/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Client ID** and **Client Secret** of your organization's API client (SportsEngine → API Settings, with the redirect URI https://sportsengine.usefulapi.io/callback added), then sign in and approve access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sportsengine_list_organizations` | read | List SportsEngine organizations |
| `sportsengine_get_organization` | read | Get a SportsEngine organization |
| `sportsengine_list_teams` | read | List teams of an organization |
| `sportsengine_get_team` | read | Get a team with its roster |
| `sportsengine_list_events` | read | List events of an organization |
| `sportsengine_list_registrations` | read | List registrations of an organization |
| `sportsengine_get_registration` | read | Get a registration |
| `sportsengine_update_event` | **write** | Update an event |
| `sportsengine_update_event_score` | **write** | Update an event score |
| `sportsengine_usage_status` | meta | Usage status (free-tier meter) |
| `sportsengine_request_feature` | meta | Request a missing feature |
| `sportsengine_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sportsengine_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sportsengine/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sportsengine_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sportsengine_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sportsengine_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
