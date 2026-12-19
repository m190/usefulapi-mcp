# Breezeway MCP by usefulapi

Use your [Breezeway](https://www.breezeway.io) account from Claude, Cursor, or any MCP client. Read properties, reservations, tasks, people and supplies, and create, change, close, reopen, approve and comment on tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://breezeway.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://breezeway.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http breezeway https://breezeway.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=breezeway&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbreezeway.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "breezeway": {
      "url": "https://breezeway.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Breezeway credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/breezeway/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Breezeway client id** and **client secret** (issued on request through the form at developer.breezeway.io → Obtaining Credentials). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `breezeway_list_companies` | read | List companies |
| `breezeway_list_properties` | read | List properties |
| `breezeway_get_property` | read | Get property |
| `breezeway_list_property_tags` | read | List property tags |
| `breezeway_list_reservations` | read | List reservations |
| `breezeway_get_reservation` | read | Get reservation |
| `breezeway_list_reservation_tasks` | read | List tasks linked to a reservation |
| `breezeway_list_tasks` | read | List tasks |
| `breezeway_get_task` | read | Get task |
| `breezeway_get_task_comments` | read | Get task comments |
| `breezeway_get_task_requirements` | read | Get task checklist responses |
| `breezeway_list_task_tags` | read | List task tags |
| `breezeway_list_people` | read | List people |
| `breezeway_get_person` | read | Get person |
| `breezeway_list_templates` | read | List task templates |
| `breezeway_list_subdepartments` | read | List subdepartments |
| `breezeway_list_supplies` | read | List supplies |
| `breezeway_create_task` | **write** | Create task |
| `breezeway_update_task` | **write** | Update task |
| `breezeway_close_task` | **write** | Close task |
| `breezeway_approve_task` | **write** | Approve task |
| `breezeway_reopen_task` | **write** | Reopen task |
| `breezeway_add_task_comment` | **write** | Add task comment |
| `breezeway_usage_status` | meta | Usage status (free-tier meter) |
| `breezeway_request_feature` | meta | Request a missing feature |
| `breezeway_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `breezeway_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/breezeway/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `breezeway_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `breezeway_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `breezeway_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
