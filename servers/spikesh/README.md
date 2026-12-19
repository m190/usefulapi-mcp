# Spike.sh MCP by usefulapi

Manage [Spike.sh](https://spike.sh) incident response from Claude, Cursor, or any MCP client — read
incidents, on-call schedules, escalation policies and services, and acknowledge, resolve, or set the
priority of incidents. Hosted, no local install: connect with your Spike.sh API key.

**Live endpoint:** `https://spikesh.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://spikesh.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http spikesh https://spikesh.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=spikesh&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fspikesh.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "spikesh": {
      "url": "https://spikesh.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Spike.sh credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/spikesh/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your **Spike.sh API key** (Spike.sh → Settings → API).
It's validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `spike_list_teams` | read | List teams |
| `spike_list_incidents` | read | List incidents |
| `spike_list_triggered_incidents` | read | List triggered incidents |
| `spike_list_acknowledged_incidents` | read | List acknowledged incidents |
| `spike_get_incident` | read | Get incident |
| `spike_get_incident_activity_log` | read | Get incident activity log |
| `spike_list_on_calls` | read | List on-call schedules |
| `spike_get_on_call` | read | Get on-call schedule |
| `spike_who_is_on_call_next` | read | Who is on call next |
| `spike_list_escalations` | read | List escalation policies |
| `spike_get_escalation` | read | Get escalation policy |
| `spike_list_services` | read | List services |
| `spike_get_service` | read | Get service |
| `spike_acknowledge_incidents` | **write** | Acknowledge incidents |
| `spike_resolve_incidents` | **write** | Resolve incidents |
| `spike_set_incident_priority` | **write** | Set incident priority |
| `spike_usage_status` | meta | Usage status (free-tier meter) |
| `spike_request_feature` | meta | Request a missing feature |
| `spike_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `spike_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/spikesh/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `spike_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `spike_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `spike_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
