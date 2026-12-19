# Paydirt MCP by usefulapi

Use your [Paydirt](https://paydirtapp.com) account from Claude, Cursor, or any MCP client. Read, create and update clients, projects and jobs, and log time. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://paydirt.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://paydirt.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http paydirt https://paydirt.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=paydirt&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpaydirt.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "paydirt": {
      "url": "https://paydirt.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Paydirt credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/paydirt/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Paydirt API key**, which you find under Password Settings. Your Paydirt user needs full permissions (Team Settings). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `paydirt_list_clients` | read | List clients |
| `paydirt_get_client` | read | Get a client |
| `paydirt_create_client` | **write** | Create a client |
| `paydirt_update_client` | **write** | Update a client |
| `paydirt_list_projects` | read | List projects |
| `paydirt_get_project` | read | Get a project |
| `paydirt_create_project` | **write** | Create a project |
| `paydirt_update_project` | **write** | Update a project |
| `paydirt_list_jobs` | read | List jobs |
| `paydirt_get_job` | read | Get a job |
| `paydirt_create_job` | **write** | Create a job |
| `paydirt_update_job` | **write** | Update a job |
| `paydirt_list_time_logs` | read | List time logs |
| `paydirt_get_time_log` | read | Get a time log |
| `paydirt_create_time_log` | **write** | Log time |
| `paydirt_list_users` | read | List users |
| `paydirt_usage_status` | meta | Usage status (free-tier meter) |
| `paydirt_request_feature` | meta | Request a missing feature |
| `paydirt_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `paydirt_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/paydirt/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `paydirt_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `paydirt_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `paydirt_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
