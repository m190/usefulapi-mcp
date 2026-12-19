# DeployHQ MCP by usefulapi

Use your [DeployHQ](https://www.deployhq.com) account from Claude, Cursor, or any MCP client. Read projects, servers, deployments, step logs and undeployed commits; the server cannot start, retry or roll back a deployment. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://deployhq.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://deployhq.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http deployhq https://deployhq.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=deployhq&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdeployhq.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "deployhq": {
      "url": "https://deployhq.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your DeployHQ credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/deployhq/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **DeployHQ account** (the first part of `https://yourcompany.deployhq.com`), your **DeployHQ login email** and a **DeployHQ API key** (Settings → Developers; a read-only key is recommended). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `deployhq_get_account` | read | Get account |
| `deployhq_get_profile` | read | Get profile |
| `deployhq_list_zones` | read | List deployment zones |
| `deployhq_list_projects` | read | List projects |
| `deployhq_get_project` | read | Get project |
| `deployhq_list_servers` | read | List servers |
| `deployhq_get_server` | read | Get server |
| `deployhq_list_deployments` | read | List deployments |
| `deployhq_get_deployment` | read | Get deployment |
| `deployhq_get_deployment_log` | read | Get deployment step log |
| `deployhq_list_undeployed_changes` | read | List undeployed commits |
| `deployhq_usage_status` | meta | Usage status (free-tier meter) |
| `deployhq_request_feature` | meta | Request a missing feature |
| `deployhq_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `deployhq_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/deployhq/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `deployhq_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `deployhq_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `deployhq_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
