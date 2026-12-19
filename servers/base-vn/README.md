# Base.vn MCP by usefulapi

Use your [Base.vn](https://base.vn) account from Claude, Cursor, or any MCP client. Read projects, tasks, departments and activity logs, and create, edit or complete tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://base-vn.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://base-vn.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http base-vn https://base-vn.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=base-vn&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbase-vn.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "base-vn": {
      "url": "https://base-vn.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Base.vn credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/base-vn/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Base access token**, the `access_token` of the Base account whose data you want to read and change. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `basevn_list_projects` | read | List projects |
| `basevn_get_project` | read | Get a project |
| `basevn_get_project_details` | read | Get project details |
| `basevn_list_project_tasks` | read | List tasks of a project |
| `basevn_get_task` | read | Get a task |
| `basevn_list_task_comments` | read | List task comments |
| `basevn_get_task_activity` | read | Get task activity log |
| `basevn_get_task_custom_fields` | read | Get task custom fields |
| `basevn_get_tasklist` | read | Get a tasklist |
| `basevn_list_departments` | read | List departments |
| `basevn_get_department` | read | Get a department |
| `basevn_list_topics` | read | List topics of a project |
| `basevn_get_topic` | read | Get a topic |
| `basevn_list_user_tasks` | read | List tasks of a user |
| `basevn_list_user_activities` | read | List activities of a user |
| `basevn_create_task` | **write** | Create a task |
| `basevn_edit_task` | **write** | Edit a task |
| `basevn_mark_task_done` | **write** | Mark a task done |
| `basevn_usage_status` | meta | Usage status (free-tier meter) |
| `basevn_request_feature` | meta | Request a missing feature |
| `basevn_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `basevn_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/base-vn/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `basevn_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `basevn_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `basevn_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
