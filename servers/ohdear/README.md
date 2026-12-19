# Oh Dear MCP by usefulapi

Use your [Oh Dear](https://ohdear.app) account from Claude, Cursor, or any MCP client. Read monitors, uptime, downtime, broken links, certificates, Lighthouse reports and status pages, and pause alerts with snooze or maintenance windows. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://ohdear.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://ohdear.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http ohdear https://ohdear.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=ohdear&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fohdear.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "ohdear": {
      "url": "https://ohdear.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Oh Dear credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/ohdear/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Oh Dear API token** (Oh Dear → API access). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `ohdear_get_account` | read | Get the account |
| `ohdear_list_monitors` | read | List monitors |
| `ohdear_get_monitor` | read | Get a monitor |
| `ohdear_find_monitor_by_url` | read | Find a monitor by URL |
| `ohdear_get_uptime` | read | Get uptime percentages |
| `ohdear_list_downtime_periods` | read | List downtime periods |
| `ohdear_get_check_summary` | read | Get a check summary |
| `ohdear_list_check_runs` | read | List check runs |
| `ohdear_get_broken_links` | read | Get broken links |
| `ohdear_get_mixed_content` | read | Get mixed content |
| `ohdear_get_certificate_health` | read | Get certificate health |
| `ohdear_get_latest_lighthouse_report` | read | Get the latest Lighthouse report |
| `ohdear_list_status_pages` | read | List status pages |
| `ohdear_get_status_page` | read | Get a status page |
| `ohdear_list_maintenance_periods` | read | List maintenance periods |
| `ohdear_list_tags` | read | List tags |
| `ohdear_snooze_check` | **write** | Snooze a check |
| `ohdear_unsnooze_check` | **write** | Remove a check snooze |
| `ohdear_start_maintenance` | **write** | Start maintenance |
| `ohdear_stop_maintenance` | **write** | Stop maintenance |
| `ohdear_usage_status` | meta | Usage status (free-tier meter) |
| `ohdear_request_feature` | meta | Request a missing feature |
| `ohdear_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `ohdear_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/ohdear/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `ohdear_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `ohdear_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `ohdear_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
