# WorkflowMAX MCP by usefulapi

Use your [WorkflowMAX](https://www.workflowmax.com) account from Claude, Cursor, or any MCP client. It reads jobs, clients, leads, quotes, timesheets, staff and task templates, and adds notes to jobs. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://workflowmax.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://workflowmax.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http workflowmax https://workflowmax.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=workflowmax&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fworkflowmax.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "workflowmax": {
      "url": "https://workflowmax.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your WorkflowMAX account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/workflowmax/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to WorkflowMAX and approve access. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `workflowmax_get_me` | read | Get the signed-in user |
| `workflowmax_list_accounts` | read | List account codes |
| `workflowmax_list_clients` | read | List clients |
| `workflowmax_get_client` | read | Get a client |
| `workflowmax_list_jobs` | read | List jobs |
| `workflowmax_get_job` | read | Get a job |
| `workflowmax_list_job_costs` | read | List costs on a job |
| `workflowmax_list_job_notes` | read | List job notes |
| `workflowmax_list_job_tasks` | read | List job tasks |
| `workflowmax_list_leads` | read | List leads |
| `workflowmax_get_lead` | read | Get a lead |
| `workflowmax_list_quotes` | read | List quotes |
| `workflowmax_get_quote` | read | Get a quote |
| `workflowmax_list_timesheets` | read | List timesheets |
| `workflowmax_get_timesheet` | read | Get a timesheet entry |
| `workflowmax_list_staff` | read | List staff |
| `workflowmax_get_staff` | read | Get a staff member |
| `workflowmax_list_tasks` | read | List task templates |
| `workflowmax_get_task` | read | Get a task template |
| `workflowmax_add_job_note` | **write** | Add a note to a job |
| `workflowmax_usage_status` | meta | Usage status (free-tier meter) |
| `workflowmax_request_feature` | meta | Request a missing feature |
| `workflowmax_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `workflowmax_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/workflowmax/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `workflowmax_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `workflowmax_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `workflowmax_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
