# HetrixTools MCP by usefulapi

Use your [HetrixTools](https://hetrixtools.com) account from Claude, Cursor, or any MCP client. Read uptime and blacklist monitors, downtimes, status pages and server metrics, and pause or unpause an uptime monitor. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://hetrixtools.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hetrixtools.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hetrixtools https://hetrixtools.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hetrixtools&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhetrixtools.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hetrixtools": {
      "url": "https://hetrixtools.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your HetrixTools credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hetrixtools/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **HetrixTools API key** (Account → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hetrixtools_get_api_scope` | read | Get API key scope |
| `hetrixtools_get_account_limits` | read | Get account limits |
| `hetrixtools_list_activity_log` | read | List account activity |
| `hetrixtools_list_contact_lists` | read | List contact lists |
| `hetrixtools_list_blacklist_monitors` | read | List blacklist monitors |
| `hetrixtools_get_blacklist_report` | read | Get a blacklist report |
| `hetrixtools_list_blacklist_history` | read | List blacklist history |
| `hetrixtools_list_uptime_monitors` | read | List uptime monitors |
| `hetrixtools_get_uptime_report` | read | Get an uptime report |
| `hetrixtools_list_downtimes` | read | List downtimes |
| `hetrixtools_get_location_fail_log` | read | Get the location fail log |
| `hetrixtools_get_network_diagnostics` | read | Get network diagnostics |
| `hetrixtools_get_private_notes` | read | Get private notes |
| `hetrixtools_get_server_agent_metrics` | read | Get server agent metrics |
| `hetrixtools_set_monitor_paused` | **write** | Pause or unpause an uptime monitor |
| `hetrixtools_list_status_pages` | read | List status pages |
| `hetrixtools_list_scheduled_maintenance` | read | List scheduled maintenance |
| `hetrixtools_usage_status` | meta | Usage status (free-tier meter) |
| `hetrixtools_request_feature` | meta | Request a missing feature |
| `hetrixtools_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hetrixtools_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hetrixtools/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hetrixtools_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hetrixtools_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hetrixtools_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
