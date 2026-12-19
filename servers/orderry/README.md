# Orderry MCP by usefulapi

Use your [Orderry](https://www.orderry.com) account from Claude, Cursor, or any MCP client. It reads jobs, tasks, schedules, inquiries, invoices, catalog items and call transcripts, and it can create tasks, add task comments and change task status. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://orderry.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://orderry.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http orderry https://orderry.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=orderry&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Forderry.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "orderry": {
      "url": "https://orderry.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Orderry credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/orderry/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Orderry API key** (find it in Orderry under Settings → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `orderry_get_company` | read | Get company |
| `orderry_list_locations` | read | List locations |
| `orderry_list_employees` | read | List employees |
| `orderry_get_employee` | read | Get employee |
| `orderry_list_employee_groups` | read | List employee groups |
| `orderry_list_work_schedule` | read | List work schedule |
| `orderry_list_timesheets` | read | List timesheets |
| `orderry_list_tasks` | read | List tasks |
| `orderry_get_task` | read | Get task |
| `orderry_list_task_statuses` | read | List task statuses |
| `orderry_create_task` | **write** | Create task |
| `orderry_create_task_comment` | **write** | Add task comment |
| `orderry_change_task_status` | **write** | Change task status |
| `orderry_list_inquiries` | read | List inquiries |
| `orderry_get_inquiry` | read | Get inquiry |
| `orderry_list_bookings` | read | List bookings |
| `orderry_get_booking` | read | Get booking |
| `orderry_list_orders` | read | List orders |
| `orderry_get_order` | read | Get order |
| `orderry_list_estimates` | read | List estimates |
| `orderry_list_invoices` | read | List invoices |
| `orderry_get_invoice` | read | Get invoice |
| `orderry_list_sales` | read | List sales |
| `orderry_list_people` | read | List people |
| `orderry_get_person` | read | Get person |
| `orderry_list_services` | read | List services |
| `orderry_list_products` | read | List products |
| `orderry_list_calls` | read | List calls |
| `orderry_get_call_transcript` | read | Get call transcript |
| `orderry_usage_status` | meta | Usage status (free-tier meter) |
| `orderry_request_feature` | meta | Request a missing feature |
| `orderry_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `orderry_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/orderry/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `orderry_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `orderry_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `orderry_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
