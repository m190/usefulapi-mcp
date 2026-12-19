# Datadog MCP by usefulapi

Use your [Datadog](https://www.datadoghq.com) account from Claude, Cursor, or any MCP client. Read monitors, logs, metrics, incidents and SLOs, and mute or unmute a host. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://datadog.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://datadog.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http datadog https://datadog.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=datadog&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdatadog.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "datadog": {
      "url": "https://datadog.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Datadog credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/datadog/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Datadog API key** and an **application key** (Organization Settings → API Keys and Application Keys), and your **Datadog site** (the address in your Datadog URL, for example datadoghq.eu). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `datadog_get_current_user` | read | Get the signed-in user |
| `datadog_list_monitors` | read | List monitors |
| `datadog_search_monitors` | read | Search monitors |
| `datadog_get_monitor` | read | Get a monitor |
| `datadog_list_dashboards` | read | List dashboards |
| `datadog_get_dashboard` | read | Get a dashboard |
| `datadog_query_metrics` | read | Query metric time series |
| `datadog_search_logs` | read | Search logs |
| `datadog_list_events` | read | List events |
| `datadog_list_hosts` | read | List hosts |
| `datadog_list_incidents` | read | List incidents |
| `datadog_get_incident` | read | Get an incident |
| `datadog_list_slos` | read | List service level objectives |
| `datadog_list_synthetic_tests` | read | List synthetic tests |
| `datadog_list_downtimes` | read | List downtimes |
| `datadog_list_teams` | read | List teams |
| `datadog_list_users` | read | List users |
| `datadog_mute_host` | **write** | Mute a host |
| `datadog_unmute_host` | **write** | Unmute a host |
| `datadog_usage_status` | meta | Usage status (free-tier meter) |
| `datadog_request_feature` | meta | Request a missing feature |
| `datadog_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `datadog_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/datadog/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `datadog_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `datadog_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `datadog_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
