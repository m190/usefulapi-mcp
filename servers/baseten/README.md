# Baseten MCP by usefulapi

Use your [Baseten](https://www.baseten.co) account from Claude, Cursor, or any MCP client. Read teams, models, deployments, logs, metrics, training jobs, secret names and audit logs, without making changes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://baseten.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://baseten.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http baseten https://baseten.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=baseten&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbaseten.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "baseten": {
      "url": "https://baseten.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Baseten credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/baseten/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Baseten API key** (API keys in your Baseten workspace). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `baseten_list_teams` | read | List teams |
| `baseten_get_team` | read | Get team |
| `baseten_list_regions` | read | List regions |
| `baseten_list_instance_types` | read | List instance types |
| `baseten_list_instance_type_prices` | read | List instance type prices |
| `baseten_list_models` | read | List models |
| `baseten_get_model` | read | Get model |
| `baseten_list_model_deployments` | read | List model deployments |
| `baseten_get_model_deployment` | read | Get model deployment |
| `baseten_get_deployment_logs` | read | Get deployment logs |
| `baseten_get_deployment_metrics` | read | Get deployment metrics |
| `baseten_list_deployment_replicas` | read | List deployment replicas |
| `baseten_list_model_environments` | read | List model environments |
| `baseten_get_model_environment` | read | Get model environment |
| `baseten_list_training_projects` | read | List training projects |
| `baseten_list_training_jobs` | read | List training jobs |
| `baseten_get_training_job` | read | Get training job |
| `baseten_list_secrets` | read | List secrets |
| `baseten_list_audit_logs` | read | List audit logs |
| `baseten_usage_status` | meta | Usage status (free-tier meter) |
| `baseten_request_feature` | meta | Request a missing feature |
| `baseten_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `baseten_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/baseten/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `baseten_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `baseten_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `baseten_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
