# Scalingo MCP by usefulapi

Inspect and operate your Scalingo PaaS apps — deploy, scale, restart and read logs — from Claude, Cursor, or any MCP client. Hosted, no local install — connect with your Scalingo API token.

**Live endpoint:** `https://scalingo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/scalingo

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://scalingo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http scalingo https://scalingo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=scalingo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fscalingo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "scalingo": {
      "url": "https://scalingo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Scalingo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/scalingo/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your Scalingo API token. It's validated, stored per-user, and scoped to you.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `scalingo_list_apps` | read | List apps |
| `scalingo_get_app` | read | Get an app |
| `scalingo_list_containers` | read | List containers (formation) |
| `scalingo_get_app_stats` | read | Get container stats |
| `scalingo_list_deployments` | read | List deployments |
| `scalingo_get_deployment` | read | Get a deployment |
| `scalingo_get_app_logs` | read | Get recent app logs |
| `scalingo_list_variables` | read | List environment variables |
| `scalingo_list_collaborators` | read | List collaborators |
| `scalingo_list_domains` | read | List domains |
| `scalingo_list_addons` | read | List addons |
| `scalingo_list_addon_providers` | read | List addon providers |
| `scalingo_list_app_events` | read | List app events |
| `scalingo_get_operation` | read | Get an operation |
| `scalingo_list_regions` | read | List regions |
| `scalingo_get_account` | read | Get current account |
| `scalingo_request` | read | Raw read request |
| `scalingo_restart_app` | **write** | Restart app |
| `scalingo_scale_app` | **write** | Scale app |
| `scalingo_set_variables` | **write** | Set environment variables (bulk) |
| `scalingo_trigger_deployment` | **write** | Trigger a deployment |
| `scalingo_usage_status` | meta | Usage status (free-tier meter) |
| `scalingo_request_feature` | meta | Request a missing feature |
| `scalingo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `scalingo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/scalingo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `scalingo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `scalingo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `scalingo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
