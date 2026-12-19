# Teamwork.com MCP by usefulapi

Use your [Teamwork.com](https://www.teamwork.com) account from Claude, Cursor, or any MCP client. Read projects, task lists, tasks, people and time entries, and create, update and complete tasks or log time. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://teamwork.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://teamwork.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http teamwork https://teamwork.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=teamwork&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fteamwork.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "teamwork": {
      "url": "https://teamwork.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Teamwork.com credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/teamwork/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Teamwork site name** (the part before .teamwork.com), your **hosting region** (US or EU), and your **personal API key** (Edit my details → API & Mobile in Teamwork). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `teamwork_me` | read | Get the signed-in user |
| `teamwork_list_projects` | read | List projects |
| `teamwork_get_project` | read | Get a project |
| `teamwork_list_tasklists` | read | List task lists |
| `teamwork_list_tasks` | read | List tasks |
| `teamwork_get_task` | read | Get a task |
| `teamwork_list_people` | read | List people |
| `teamwork_list_timelogs` | read | List time entries |
| `teamwork_create_task` | **write** | Create a task |
| `teamwork_update_task` | **write** | Update a task |
| `teamwork_complete_task` | **write** | Complete a task |
| `teamwork_uncomplete_task` | **write** | Reopen a task |
| `teamwork_create_timelog` | **write** | Log time on a task |
| `teamwork_usage_status` | meta | Usage status (free-tier meter) |
| `teamwork_request_feature` | meta | Request a missing feature |
| `teamwork_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `teamwork_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/teamwork/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `teamwork_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `teamwork_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `teamwork_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
