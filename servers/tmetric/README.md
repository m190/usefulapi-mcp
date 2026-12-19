# TMetric MCP by usefulapi

Use your [TMetric](https://tmetric.com) account from Claude, Cursor, or any MCP client. Read time entries, projects, clients, reports, invoices and expenses, and write time entries, clients and projects. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://tmetric.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://tmetric.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http tmetric https://tmetric.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=tmetric&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftmetric.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "tmetric": {
      "url": "https://tmetric.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your TMetric credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/tmetric/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **TMetric personal API token** (My Profile → Get new API token; valid for 1 year). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `tmetric_get_user` | read | Get my profile |
| `tmetric_list_members` | read | List workspace members |
| `tmetric_list_clients` | read | List clients |
| `tmetric_list_projects` | read | List projects |
| `tmetric_get_project_details` | read | Get project details |
| `tmetric_list_time_entries` | read | List time entries |
| `tmetric_get_latest_time_entry` | read | Get latest time entry |
| `tmetric_list_recent_tasks` | read | List recent tasks |
| `tmetric_get_task` | read | Get task |
| `tmetric_get_project_summary_report` | read | Get project summary report |
| `tmetric_get_profitability_report` | read | Get profitability report |
| `tmetric_list_invoices` | read | List invoices |
| `tmetric_get_invoice` | read | Get invoice |
| `tmetric_list_timesheets` | read | List timesheets |
| `tmetric_list_expenses` | read | List expenses |
| `tmetric_create_time_entry` | **write** | Create time entry |
| `tmetric_create_client` | **write** | Create client |
| `tmetric_create_project` | **write** | Create project |
| `tmetric_update_project` | **write** | Update project |
| `tmetric_set_client_status` | **write** | Set client status |
| `tmetric_usage_status` | meta | Usage status (free-tier meter) |
| `tmetric_request_feature` | meta | Request a missing feature |
| `tmetric_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `tmetric_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/tmetric/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `tmetric_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `tmetric_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `tmetric_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
