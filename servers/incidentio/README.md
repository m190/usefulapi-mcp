# incident.io MCP by usefulapi

Use your [incident.io](https://incident.io) account from Claude, Cursor, or any MCP client. It reads incidents, actions, follow-ups, alerts, escalations and on-call schedules, and cannot change them. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://incidentio.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://incidentio.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http incidentio https://incidentio.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=incidentio&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fincidentio.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "incidentio": {
      "url": "https://incidentio.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your incident.io credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/incidentio/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **incident.io API key** (Settings → API keys; give it the view permissions you need). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `incidentio_get_identity` | read | Get API key identity |
| `incidentio_list_incidents` | read | List incidents |
| `incidentio_get_incident` | read | Get an incident |
| `incidentio_list_actions` | read | List actions |
| `incidentio_list_follow_ups` | read | List follow-ups |
| `incidentio_list_alerts` | read | List alerts |
| `incidentio_list_escalations` | read | List escalations |
| `incidentio_get_escalation` | read | Get an escalation |
| `incidentio_list_schedules` | read | List on-call schedules |
| `incidentio_get_schedule` | read | Get an on-call schedule |
| `incidentio_list_users` | read | List users |
| `incidentio_list_teams` | read | List teams |
| `incidentio_list_severities` | read | List severities |
| `incidentio_list_incident_statuses` | read | List incident statuses |
| `incidentio_list_incident_types` | read | List incident types |
| `incidentio_list_custom_fields` | read | List custom fields |
| `incidentio_list_status_pages` | read | List status pages |
| `incidentio_list_catalog_entries` | read | List catalog entries |
| `incidentio_usage_status` | meta | Usage status (free-tier meter) |
| `incidentio_request_feature` | meta | Request a missing feature |
| `incidentio_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `incidentio_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/incidentio/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `incidentio_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `incidentio_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `incidentio_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
