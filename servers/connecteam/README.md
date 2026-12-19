# Connecteam MCP by usefulapi

Use [Connecteam](https://connecteam.com) from Claude, Cursor, or any MCP client — read Connecteam users, shifts, time clock, jobs, time off, tasks and forms; create shifts and tasks.
Hosted, no local install: connect with your own Connecteam credentials.

**Live endpoint:** `https://connecteam.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/connecteam

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://connecteam.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http connecteam https://connecteam.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=connecteam&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fconnecteam.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "connecteam": {
      "url": "https://connecteam.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Connecteam credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/connecteam/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Connecteam API key and region**.
Your credentials are validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `connecteam_get_account` | read | Get account |
| `connecteam_list_users` | read | List users |
| `connecteam_list_schedulers` | read | List schedulers |
| `connecteam_list_shifts` | read | List shifts |
| `connecteam_get_shift` | read | Get shift |
| `connecteam_create_shift` | **write** | Create shift |
| `connecteam_list_time_clocks` | read | List time clocks |
| `connecteam_list_time_activities` | read | List time activities |
| `connecteam_get_timesheet_totals` | read | Get timesheet totals |
| `connecteam_list_jobs` | read | List jobs |
| `connecteam_get_job` | read | Get job |
| `connecteam_list_time_off_policy_types` | read | List time-off policy types |
| `connecteam_list_time_off_requests` | read | List time-off requests |
| `connecteam_list_task_boards` | read | List task boards |
| `connecteam_list_tasks` | read | List tasks |
| `connecteam_list_task_labels` | read | List task labels |
| `connecteam_create_task` | **write** | Create task |
| `connecteam_create_user` | **write** | Create user |
| `connecteam_create_time_off_request` | **write** | Create time-off request |
| `connecteam_clock_in` | **write** | Clock in |
| `connecteam_clock_out` | **write** | Clock out |
| `connecteam_create_job` | **write** | Create job |
| `connecteam_update_shift` | **write** | Update shift |
| `connecteam_create_time_activity` | **write** | Create time activity |
| `connecteam_update_time_activity` | **write** | Update time activity |
| `connecteam_send_private_message` | **write** | Send private chat message |
| `connecteam_list_forms` | read | List forms |
| `connecteam_list_form_submissions` | read | List form submissions |
| `connecteam_usage_status` | meta | Usage status (free-tier meter) |
| `connecteam_request_feature` | meta | Request a missing feature |
| `connecteam_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `connecteam_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per company) | 10,000 tool calls / month |
| **Pro+** (per company) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/connecteam/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `connecteam_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `connecteam_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `connecteam_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Connecteam.
