# Render MCP by usefulapi

Use your [Render](https://render.com) account from Claude, Cursor, or any MCP client. Read services, deploys, events, logs, Postgres and Key Value instances, and trigger a deploy or restart a service. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://render.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://render.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http render https://render.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=render&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frender.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "render": {
      "url": "https://render.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Render credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/render/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Render API key** (Account Settings → Create API key in Render; choose the workspace and the permissions the assistant needs). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `render_list_owners` | read | List workspaces |
| `render_list_projects` | read | List projects |
| `render_list_services` | read | List services |
| `render_get_service` | read | Get a service |
| `render_list_service_instances` | read | List service instances |
| `render_list_custom_domains` | read | List custom domains |
| `render_list_service_deploys` | read | List deploys |
| `render_get_service_deploy` | read | Get a deploy |
| `render_list_service_events` | read | List service events |
| `render_query_logs` | read | Query logs |
| `render_list_postgres` | read | List Postgres databases |
| `render_get_postgres` | read | Get a Postgres database |
| `render_list_key_value` | read | List Key Value instances |
| `render_create_deploy` | **write** | Trigger a deploy |
| `render_restart_service` | **write** | Restart a service |
| `render_usage_status` | meta | Usage status (free-tier meter) |
| `render_request_feature` | meta | Request a missing feature |
| `render_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `render_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/render/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `render_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `render_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `render_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
