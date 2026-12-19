# UptimeRobot MCP by usefulapi

Use your [UptimeRobot](https://uptimerobot.com) account from Claude, Cursor, or any MCP client. Read monitors, uptime statistics, incidents, maintenance windows and status pages, and pause or start a monitor. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://uptimerobot.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://uptimerobot.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http uptimerobot https://uptimerobot.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=uptimerobot&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fuptimerobot.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "uptimerobot": {
      "url": "https://uptimerobot.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your UptimeRobot credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/uptimerobot/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **UptimeRobot API key** (Integrations & API → API; the main key is needed to pause and start monitors). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `uptimerobot_get_account` | read | Get account |
| `uptimerobot_list_monitors` | read | List monitors |
| `uptimerobot_get_monitor` | read | Get monitor |
| `uptimerobot_get_monitor_uptime` | read | Get monitor uptime |
| `uptimerobot_get_monitor_response_time` | read | Get monitor response time |
| `uptimerobot_get_uptime_summary` | read | Get account uptime summary |
| `uptimerobot_list_incidents` | read | List incidents |
| `uptimerobot_get_incident` | read | Get incident |
| `uptimerobot_list_monitor_groups` | read | List monitor groups |
| `uptimerobot_list_maintenance_windows` | read | List maintenance windows |
| `uptimerobot_list_alert_contacts` | read | List alert contacts |
| `uptimerobot_list_tags` | read | List tags |
| `uptimerobot_list_status_pages` | read | List status pages |
| `uptimerobot_pause_monitor` | **write** | Pause monitor |
| `uptimerobot_start_monitor` | **write** | Start monitor |
| `uptimerobot_usage_status` | meta | Usage status (free-tier meter) |
| `uptimerobot_request_feature` | meta | Request a missing feature |
| `uptimerobot_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `uptimerobot_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/uptimerobot/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `uptimerobot_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `uptimerobot_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `uptimerobot_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
