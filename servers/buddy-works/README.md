# Buddy.Works MCP by usefulapi

Use your [Buddy.Works](https://buddy.works) account from Claude, Cursor, or any MCP client. Read pipelines, runs, run logs, environments and pull requests, and start or cancel runs and open pull requests. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://buddy-works.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://buddy-works.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http buddy-works https://buddy-works.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=buddy-works&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbuddy-works.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "buddy-works": {
      "url": "https://buddy-works.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Buddy.Works credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/buddy-works/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Personal Access Token** and your **region** (US, EU or Asia, the host in your Buddy URL). Create the token under your avatar → Security → Personal Access Tokens. The workspace must allow API access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `buddyworks_get_user` | read | Get the authorized user |
| `buddyworks_list_workspaces` | read | List workspaces |
| `buddyworks_get_workspace` | read | Get a workspace |
| `buddyworks_list_members` | read | List workspace members |
| `buddyworks_list_projects` | read | List projects |
| `buddyworks_get_project` | read | Get a project |
| `buddyworks_list_pipelines` | read | List pipelines |
| `buddyworks_list_executions` | read | List pipeline runs |
| `buddyworks_get_execution` | read | Get a pipeline run |
| `buddyworks_get_action_logs` | read | Get action log lines |
| `buddyworks_list_environments` | read | List environments |
| `buddyworks_get_environment` | read | Get an environment |
| `buddyworks_list_branches` | read | List branches |
| `buddyworks_list_pull_requests` | read | List pull requests |
| `buddyworks_get_pull_request` | read | Get a pull request |
| `buddyworks_run_pipeline` | **write** | Start a pipeline run |
| `buddyworks_cancel_execution` | **write** | Cancel a pipeline run |
| `buddyworks_create_pull_request` | **write** | Open a pull request |
| `buddyworks_usage_status` | meta | Usage status (free-tier meter) |
| `buddyworks_request_feature` | meta | Request a missing feature |
| `buddyworks_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `buddyworks_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/buddy-works/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `buddyworks_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `buddyworks_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `buddyworks_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
