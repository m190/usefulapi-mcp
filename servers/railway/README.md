# Railway MCP by usefulapi

Use your [Railway](https://railway.com) account from Claude, Cursor, or any MCP client. Read projects, deployments, logs and domains, and redeploy a service or restart a deployment. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://railway.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://railway.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http railway https://railway.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=railway&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frailway.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "railway": {
      "url": "https://railway.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Railway credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/railway/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Railway account token** (Account Settings → Tokens in Railway, with **No workspace** chosen). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `railway_get_me` | read | Get the signed-in account |
| `railway_list_workspaces` | read | List workspaces |
| `railway_get_workspace` | read | Get a workspace |
| `railway_list_projects` | read | List projects |
| `railway_get_project` | read | Get a project |
| `railway_list_environments` | read | List environments |
| `railway_get_service` | read | Get a service |
| `railway_get_service_instance` | read | Get a service in an environment |
| `railway_list_deployments` | read | List deployments |
| `railway_get_deployment` | read | Get a deployment |
| `railway_get_deployment_logs` | read | Get deployment logs |
| `railway_get_build_logs` | read | Get build logs |
| `railway_get_environment_logs` | read | Get environment logs |
| `railway_get_http_logs` | read | Get HTTP request logs |
| `railway_list_domains` | read | List domains of a service |
| `railway_list_variable_names` | read | List variable names |
| `railway_redeploy_service` | **write** | Redeploy a service |
| `railway_restart_deployment` | **write** | Restart a deployment |
| `railway_usage_status` | meta | Usage status (free-tier meter) |
| `railway_request_feature` | meta | Request a missing feature |
| `railway_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `railway_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/railway/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `railway_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `railway_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `railway_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
