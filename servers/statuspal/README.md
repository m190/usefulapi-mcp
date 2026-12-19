# StatusPal MCP by usefulapi

Manage [StatusPal](https://statuspal.io) status pages from Claude, Cursor, or any MCP client — read the
status-page summary, services, incidents and metrics, and create, update, post updates to, or delete
incidents. Hosted, no local install: connect with your StatusPal API key.

**Live endpoint:** `https://statuspal.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://statuspal.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http statuspal https://statuspal.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=statuspal&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fstatuspal.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "statuspal": {
      "url": "https://statuspal.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your StatusPal credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/statuspal/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your **StatusPal API key** (StatusPal dashboard → API keys).
It's validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `statuspal_get_summary` | read | Get status page summary |
| `statuspal_get_status` | read | Get overall status |
| `statuspal_list_services` | read | List services |
| `statuspal_get_service_status` | read | Get service status |
| `statuspal_list_incidents` | read | List incidents |
| `statuspal_get_incident` | read | Get incident |
| `statuspal_list_metrics` | read | List metrics |
| `statuspal_create_incident` | **write** | Create incident |
| `statuspal_update_incident` | **write** | Update incident |
| `statuspal_create_incident_update` | **write** | Post incident update |
| `statuspal_delete_incident` | **write** | Delete incident |
| `statuspal_usage_status` | meta | Usage status (free-tier meter) |
| `statuspal_request_feature` | meta | Request a missing feature |
| `statuspal_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `statuspal_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/statuspal/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `statuspal_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `statuspal_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `statuspal_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
