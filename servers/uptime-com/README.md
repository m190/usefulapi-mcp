# Uptime.com MCP by usefulapi

Use your [Uptime.com](https://uptime.com) account from Claude, Cursor, or any MCP client. Read checks, alerts, outages and status pages, and pause or resume a check. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://uptime-com.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://uptime-com.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http uptime-com https://uptime-com.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=uptime-com&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fuptime-com.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "uptime-com": {
      "url": "https://uptime-com.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Uptime.com credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/uptime-com/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Uptime.com API token** (app.uptime.com/api/tokens; API tokens need a paid Uptime.com plan). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `uptime_com_get_account` | read | Get the authenticated user |
| `uptime_com_list_checks` | read | List checks |
| `uptime_com_get_check` | read | Get a check |
| `uptime_com_get_check_status` | read | Get a check's current status |
| `uptime_com_get_check_stats` | read | Get check uptime and response-time statistics |
| `uptime_com_get_check_response_times` | read | Get check response-time datapoints |
| `uptime_com_list_check_locations` | read | List probe locations |
| `uptime_com_pause_check` | **write** | Pause a check |
| `uptime_com_resume_check` | **write** | Resume a check |
| `uptime_com_list_alerts` | read | List alerts |
| `uptime_com_get_alert` | read | Get an alert |
| `uptime_com_list_outages` | read | List outages |
| `uptime_com_get_outage` | read | Get an outage |
| `uptime_com_list_status_pages` | read | List status pages |
| `uptime_com_get_status_page_status` | read | Get a status page's current status |
| `uptime_com_list_maintenance_occurrences` | read | List maintenance windows |
| `uptime_com_list_contacts` | read | List contacts |
| `uptime_com_list_check_tags` | read | List check tags |
| `uptime_com_usage_status` | meta | Usage status (free-tier meter) |
| `uptime_com_request_feature` | meta | Request a missing feature |
| `uptime_com_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `uptime_com_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/uptime-com/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `uptime_com_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `uptime_com_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `uptime_com_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
