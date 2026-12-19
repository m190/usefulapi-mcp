# PagerTree MCP by usefulapi

Use your [PagerTree](https://pagertree.com) account from Claude, Cursor, or any MCP client. Read alerts, teams, schedules and on-call shifts, and create, acknowledge or resolve alerts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://pagertree.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://pagertree.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http pagertree https://pagertree.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=pagertree&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpagertree.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "pagertree": {
      "url": "https://pagertree.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your PagerTree credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/pagertree/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **PagerTree API key** (create it on your PagerTree User Settings page). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `pagertree_list_alerts` | read | List alerts |
| `pagertree_get_alert` | read | Get an alert |
| `pagertree_list_alert_comments` | read | List alert comments |
| `pagertree_list_teams` | read | List teams |
| `pagertree_get_team` | read | Get a team |
| `pagertree_get_team_oncall` | read | Get who is on call for a team |
| `pagertree_list_team_alerts` | read | List a team's alerts |
| `pagertree_list_schedules` | read | List schedules |
| `pagertree_get_schedule_oncall` | read | Get who is on call for a schedule |
| `pagertree_list_schedule_window_events` | read | List a schedule's on-call shifts in a time window |
| `pagertree_list_escalation_policies` | read | List escalation policies |
| `pagertree_list_users` | read | List users |
| `pagertree_list_integrations` | read | List integrations |
| `pagertree_list_maintenance_windows` | read | List maintenance windows |
| `pagertree_create_alert` | **write** | Create an alert |
| `pagertree_acknowledge_alert` | **write** | Acknowledge an alert |
| `pagertree_resolve_alert` | **write** | Resolve an alert |
| `pagertree_add_alert_comment` | **write** | Add a comment to an alert |
| `pagertree_usage_status` | meta | Usage status (free-tier meter) |
| `pagertree_request_feature` | meta | Request a missing feature |
| `pagertree_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `pagertree_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/pagertree/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `pagertree_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `pagertree_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `pagertree_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
