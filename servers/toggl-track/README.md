# Toggl Track MCP by usefulapi

Use your [Toggl Track](https://toggl.com) account from Claude, Cursor, or any MCP client. Read workspaces, projects and time entries, and start, stop or add time entries. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://toggl-track.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://toggl-track.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http toggl-track https://toggl-track.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=toggl-track&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftoggl-track.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "toggl-track": {
      "url": "https://toggl-track.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Toggl Track credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/toggl-track/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Toggl Track API token** (Profile settings in Toggl Track). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `toggl_get_me` | read | Get the current user |
| `toggl_list_workspaces` | read | List workspaces |
| `toggl_get_workspace_statistics` | read | Get workspace statistics |
| `toggl_list_workspace_users` | read | List workspace users |
| `toggl_list_groups` | read | List groups |
| `toggl_list_time_entries` | read | List time entries |
| `toggl_search_time_entries` | read | Search time entries (detailed report) |
| `toggl_summary_report` | read | Get a summary report |
| `toggl_get_current_time_entry` | read | Get the running time entry |
| `toggl_list_projects` | read | List projects |
| `toggl_get_project` | read | Get a project |
| `toggl_list_tasks` | read | List tasks of a project |
| `toggl_list_tags` | read | List tags |
| `toggl_list_clients` | read | List clients |
| `toggl_start_time_entry` | **write** | Start a time entry |
| `toggl_stop_time_entry` | **write** | Stop a time entry |
| `toggl_create_time_entry` | **write** | Add a time entry |
| `toggl_create_project` | **write** | Create a project |
| `toggl_update_project` | **write** | Update a project |
| `toggl_create_task` | **write** | Create a task |
| `toggl_update_task` | **write** | Update a task |
| `toggl_create_tag` | **write** | Create a tag |
| `toggl_create_client` | **write** | Create a client |
| `toggl_update_client` | **write** | Update a client |
| `toggl_usage_status` | meta | Usage status (free-tier meter) |
| `toggl_request_feature` | meta | Request a missing feature |
| `toggl_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `toggl_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/toggl-track/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `toggl_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `toggl_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `toggl_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
