# TeamSnap MCP by usefulapi

Use your [TeamSnap](https://www.teamsnap.com) account from Claude, Cursor, or any MCP client. Read your teams, rosters, events and locations, and create team events. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://teamsnap.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://teamsnap.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http teamsnap https://teamsnap.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=teamsnap&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fteamsnap.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "teamsnap": {
      "url": "https://teamsnap.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your TeamSnap account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/teamsnap/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to TeamSnap and approve access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `teamsnap_get_me` | read | Get my TeamSnap profile |
| `teamsnap_list_divisions` | read | List divisions |
| `teamsnap_list_teams` | read | List teams |
| `teamsnap_list_members` | read | List team members |
| `teamsnap_list_events` | read | List team events |
| `teamsnap_list_division_events` | read | List division events |
| `teamsnap_list_locations` | read | List locations |
| `teamsnap_create_event` | **write** | Create team event |
| `teamsnap_set_rsvp` | **write** | Set event RSVP |
| `teamsnap_usage_status` | meta | Usage status (free-tier meter) |
| `teamsnap_request_feature` | meta | Request a missing feature |
| `teamsnap_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `teamsnap_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/teamsnap/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `teamsnap_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `teamsnap_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `teamsnap_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
