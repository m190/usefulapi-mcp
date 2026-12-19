# Freelo MCP by usefulapi

Use your [Freelo](https://freelo.io) account from Claude, Cursor, or any MCP client. It reads projects, tasks, comments and work reports, and it can create a task, add a comment or finish a task. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://freelo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://freelo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http freelo https://freelo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=freelo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffreelo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "freelo": {
      "url": "https://freelo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Freelo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/freelo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Freelo account email** and **Freelo API key** (Freelo → Settings, API section). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `freelo_get_user` | read | Get the connected user |
| `freelo_list_users` | read | List coworkers |
| `freelo_list_projects` | read | List projects |
| `freelo_get_project` | read | Get a project |
| `freelo_list_tasklists` | read | List tasklists |
| `freelo_list_tasks` | read | List tasks |
| `freelo_get_task` | read | Get a task |
| `freelo_get_task_description` | read | Get a task description |
| `freelo_list_comments` | read | List comments |
| `freelo_search` | read | Search Freelo |
| `freelo_list_clients` | read | List clients |
| `freelo_get_client` | read | Get a client |
| `freelo_get_timetracking_status` | read | Get the running timer |
| `freelo_list_work_reports` | read | List work reports |
| `freelo_list_notifications` | read | List notifications |
| `freelo_list_issued_invoices` | read | List issued invoices |
| `freelo_get_issued_invoice` | read | Get an issued invoice |
| `freelo_create_task` | **write** | Create a task |
| `freelo_add_comment` | **write** | Add a comment to a task |
| `freelo_finish_task` | **write** | Finish a task |
| `freelo_usage_status` | meta | Usage status (free-tier meter) |
| `freelo_request_feature` | meta | Request a missing feature |
| `freelo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `freelo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/freelo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `freelo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `freelo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `freelo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
