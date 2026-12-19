# Hyperping MCP by usefulapi

Use your [Hyperping](https://hyperping.com) account from Claude, Cursor, or any MCP client. Read monitors, healthchecks, outages, incidents and reports, and create monitors or handle outages. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://hyperping.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hyperping.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hyperping https://hyperping.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hyperping&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhyperping.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hyperping": {
      "url": "https://hyperping.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Hyperping credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hyperping/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Hyperping API key** (Project settings → Developers). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hyperping_list_monitors` | read | List monitors |
| `hyperping_get_monitor` | read | Get monitor |
| `hyperping_list_healthchecks` | read | List healthchecks |
| `hyperping_get_healthcheck` | read | Get healthcheck |
| `hyperping_pause_healthcheck` | **write** | Pause healthcheck |
| `hyperping_resume_healthcheck` | **write** | Resume healthcheck |
| `hyperping_list_incidents` | read | List incidents |
| `hyperping_get_incident` | read | Get incident |
| `hyperping_list_outages` | read | List outages |
| `hyperping_get_outage` | read | Get outage |
| `hyperping_acknowledge_outage` | **write** | Acknowledge outage |
| `hyperping_resolve_outage` | **write** | Resolve outage |
| `hyperping_list_maintenance_windows` | read | List maintenance windows |
| `hyperping_get_maintenance_window` | read | Get maintenance window |
| `hyperping_list_status_pages` | read | List status pages |
| `hyperping_get_status_page` | read | Get status page |
| `hyperping_list_monitor_reports` | read | List monitor reports |
| `hyperping_get_monitor_report` | read | Get monitor report |
| `hyperping_create_monitor` | **write** | Create monitor |
| `hyperping_usage_status` | meta | Usage status (free-tier meter) |
| `hyperping_request_feature` | meta | Request a missing feature |
| `hyperping_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hyperping_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hyperping/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hyperping_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hyperping_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hyperping_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
