# StatusGator MCP by usefulapi

Use your [StatusGator](https://statusgator.com) account from Claude, Cursor, or any MCP client. Read boards, monitors, incidents, metrics and the service catalogue, and create incidents or pause and resume website monitors. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://statusgator.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://statusgator.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http statusgator https://statusgator.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=statusgator&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fstatusgator.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "statusgator": {
      "url": "https://statusgator.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your StatusGator credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/statusgator/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **StatusGator organization API token** (the API menu in StatusGator; only organization admins can create tokens). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `statusgator_list_boards` | read | List boards |
| `statusgator_get_board` | read | Get a board |
| `statusgator_list_monitors` | read | List monitors on a board |
| `statusgator_get_board_history` | read | Get board history |
| `statusgator_get_board_uptime_report` | read | Get board uptime report |
| `statusgator_get_website_monitor_metrics` | read | Get website monitor metrics |
| `statusgator_get_ping_monitor_metrics` | read | Get ping monitor metrics |
| `statusgator_list_incidents` | read | List incidents on a board |
| `statusgator_list_outage_reports` | read | List outage reports |
| `statusgator_create_incident` | **write** | Create an incident |
| `statusgator_post_incident_update` | **write** | Post an incident update |
| `statusgator_pause_website_monitor` | **write** | Pause a website monitor |
| `statusgator_unpause_website_monitor` | **write** | Resume a website monitor |
| `statusgator_list_services` | read | List services |
| `statusgator_search_services` | read | Search services |
| `statusgator_list_service_components` | read | List service components |
| `statusgator_list_monitoring_regions` | read | List monitoring regions |
| `statusgator_list_users` | read | List users |
| `statusgator_usage_status` | meta | Usage status (free-tier meter) |
| `statusgator_request_feature` | meta | Request a missing feature |
| `statusgator_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `statusgator_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/statusgator/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `statusgator_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `statusgator_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `statusgator_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
