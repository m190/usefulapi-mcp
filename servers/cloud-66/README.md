# Cloud 66 MCP by usefulapi

Use your [Cloud 66](https://www.cloud66.com) account from Claude, Cursor, or any MCP client. It reads stacks, servers, deployments, processes, jobs and backups, and it can redeploy a stack or cancel a deployment. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://cloud-66.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://cloud-66.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http cloud-66 https://cloud-66.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=cloud-66&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcloud-66.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "cloud-66": {
      "url": "https://cloud-66.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Cloud 66 credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/cloud-66/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Cloud 66 API token** (Cloud 66 → Your Account → Apps). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `cloud66_list_stacks` | read | List stacks |
| `cloud66_get_stack` | read | Get a stack |
| `cloud66_list_stack_actions` | read | List stack actions |
| `cloud66_get_stack_action` | read | Get a stack action |
| `cloud66_list_deployments` | read | List deployments |
| `cloud66_get_deployment` | read | Get a deployment |
| `cloud66_redeploy_stack` | **write** | Redeploy a stack |
| `cloud66_cancel_deployment` | **write** | Cancel a deployment |
| `cloud66_list_servers` | read | List servers |
| `cloud66_get_server` | read | Get a server |
| `cloud66_list_server_groups` | read | List server groups |
| `cloud66_list_services` | read | List services |
| `cloud66_list_processes` | read | List processes |
| `cloud66_get_process` | read | Get a process |
| `cloud66_list_containers` | read | List containers |
| `cloud66_list_jobs` | read | List scheduled jobs |
| `cloud66_list_backups` | read | List backups |
| `cloud66_list_databases` | read | List databases |
| `cloud66_list_database_users` | read | List database users |
| `cloud66_usage_status` | meta | Usage status (free-tier meter) |
| `cloud66_request_feature` | meta | Request a missing feature |
| `cloud66_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `cloud66_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/cloud-66/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `cloud66_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `cloud66_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `cloud66_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
