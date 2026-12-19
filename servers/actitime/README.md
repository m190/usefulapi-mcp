# actiTIME MCP by usefulapi

Use your [actiTIME](https://www.actitime.com) account from Claude, Cursor, or any MCP client. Read time entries, leave, users, customers, projects and tasks, and enter or adjust time and leave, or create and update customers, projects and tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://actitime.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://actitime.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http actitime https://actitime.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=actitime&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Factitime.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "actitime": {
      "url": "https://actitime.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your actiTIME credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/actitime/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **actiTIME account** (the part after online.actitime.com/), and the **username** and **password** of a dedicated actiTIME user. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `actitime_get_info` | read | Get account settings |
| `actitime_get_current_user` | read | Get current user |
| `actitime_list_users` | read | List users |
| `actitime_get_user` | read | Get user |
| `actitime_get_user_schedule` | read | Get user schedule |
| `actitime_list_departments` | read | List departments |
| `actitime_list_user_rates` | read | List cost of work rates |
| `actitime_list_customers` | read | List customers |
| `actitime_get_customer` | read | Get customer |
| `actitime_list_projects` | read | List projects |
| `actitime_get_project` | read | Get project |
| `actitime_list_tasks` | read | List tasks |
| `actitime_get_task` | read | Get task |
| `actitime_list_comments` | read | List comments |
| `actitime_list_types_of_work` | read | List types of work |
| `actitime_list_workflow_statuses` | read | List workflow statuses |
| `actitime_list_leave_types` | read | List leave types |
| `actitime_get_time_track` | read | Get time-track |
| `actitime_get_time_track_entry` | read | Get one time-track entry |
| `actitime_get_leave_time` | read | Get leave time |
| `actitime_set_time_track` | **write** | Set time-track entry |
| `actitime_adjust_time_track` | **write** | Add or remove tracked time |
| `actitime_set_leave_time` | **write** | Set leave time |
| `actitime_adjust_leave_time` | **write** | Add or remove leave time |
| `actitime_create_customer` | **write** | Create customer |
| `actitime_update_customer` | **write** | Update customer |
| `actitime_create_project` | **write** | Create project |
| `actitime_update_project` | **write** | Update project |
| `actitime_create_task` | **write** | Create task |
| `actitime_update_task` | **write** | Update task |
| `actitime_usage_status` | meta | Usage status (free-tier meter) |
| `actitime_request_feature` | meta | Request a missing feature |
| `actitime_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `actitime_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/actitime/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `actitime_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `actitime_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `actitime_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
