# Quire MCP by usefulapi

Use your [Quire](https://quire.io) account from Claude, Cursor, or any MCP client. It reads organizations, projects, tasks, subtasks, comments, statuses, tags, members and reminders, and makes no changes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://quire.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://quire.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http quire https://quire.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=quire&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fquire.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "quire": {
      "url": "https://quire.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Quire account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/quire/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to Quire and approve access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `quire_get_current_user` | read | Get the signed-in user |
| `quire_list_organizations` | read | List organizations |
| `quire_list_projects` | read | List projects |
| `quire_get_project` | read | Get a project |
| `quire_list_project_members` | read | List project members |
| `quire_list_statuses` | read | List statuses |
| `quire_list_tags` | read | List tags |
| `quire_list_tasks` | read | List root tasks |
| `quire_list_subtasks` | read | List subtasks |
| `quire_get_task` | read | Get a task |
| `quire_search_tasks` | read | Search tasks |
| `quire_list_comments` | read | List task comments |
| `quire_list_reminders` | read | List task reminders |
| `quire_usage_status` | meta | Usage status (free-tier meter) |
| `quire_request_feature` | meta | Request a missing feature |
| `quire_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `quire_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/quire/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `quire_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `quire_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `quire_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
