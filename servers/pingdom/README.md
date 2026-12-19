# Pingdom MCP by usefulapi

Use your [Pingdom](https://www.pingdom.com) account from Claude, Cursor, or any MCP client. Read uptime checks, outages, response times, alerts and transaction checks, and pause a check or schedule a maintenance window. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://pingdom.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://pingdom.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http pingdom https://pingdom.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=pingdom&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpingdom.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "pingdom": {
      "url": "https://pingdom.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Pingdom credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/pingdom/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Pingdom API token** (My Pingdom → Settings → Pingdom API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `pingdom_get_credits` | read | Get account credits and limits |
| `pingdom_list_probes` | read | List probe servers |
| `pingdom_list_checks` | read | List uptime checks |
| `pingdom_get_check` | read | Get uptime check |
| `pingdom_get_results` | read | Get raw check results |
| `pingdom_get_uptime_summary` | read | Get average response time and uptime |
| `pingdom_get_outages` | read | Get outages (status changes) |
| `pingdom_get_performance` | read | Get performance by interval |
| `pingdom_get_hours_of_day` | read | Get response time by hour of day |
| `pingdom_get_summary_probes` | read | Get probes that tested a check |
| `pingdom_list_analyses` | read | List root cause analyses |
| `pingdom_get_analysis` | read | Get root cause analysis |
| `pingdom_list_alerts` | read | List sent alerts |
| `pingdom_list_contacts` | read | List alerting contacts |
| `pingdom_list_teams` | read | List alerting teams |
| `pingdom_list_maintenance_windows` | read | List maintenance windows |
| `pingdom_get_maintenance_window` | read | Get maintenance window |
| `pingdom_list_maintenance_occurrences` | read | List maintenance occurrences |
| `pingdom_list_transaction_checks` | read | List transaction checks |
| `pingdom_get_transaction_check` | read | Get transaction check |
| `pingdom_get_transaction_status_report` | read | Get transaction check status changes |
| `pingdom_get_transaction_performance_report` | read | Get transaction check performance |
| `pingdom_set_check_paused` | **write** | Pause or unpause an uptime check |
| `pingdom_create_maintenance_window` | **write** | Create a maintenance window |
| `pingdom_usage_status` | meta | Usage status (free-tier meter) |
| `pingdom_request_feature` | meta | Request a missing feature |
| `pingdom_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `pingdom_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/pingdom/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `pingdom_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `pingdom_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `pingdom_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
