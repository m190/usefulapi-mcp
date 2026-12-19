# AlexisHR MCP by usefulapi

Use your [AlexisHR](https://www.alexishr.com) account from Claude, Cursor, or any MCP client. It reads employees, leave, vacation balances and timesheets, read-only. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://alexishr.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://alexishr.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http alexishr https://alexishr.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=alexishr&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Falexishr.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "alexishr": {
      "url": "https://alexishr.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your AlexisHR credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/alexishr/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **AlexisHR access token** (create it in Simployer One as an account Owner, on the access tokens page). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `alexishr_list_employees` | read | List employees |
| `alexishr_get_employee` | read | Get an employee |
| `alexishr_list_companies` | read | List companies |
| `alexishr_list_departments` | read | List departments |
| `alexishr_list_offices` | read | List offices |
| `alexishr_list_teams` | read | List teams |
| `alexishr_list_cost_centers` | read | List cost centres |
| `alexishr_list_projects` | read | List projects |
| `alexishr_list_employment_types` | read | List employment types |
| `alexishr_list_leave_types` | read | List leave types |
| `alexishr_list_leaves` | read | List leave requests |
| `alexishr_get_vacation_balance` | read | Get an employee's vacation balance |
| `alexishr_list_vacation_balances` | read | List vacation balances |
| `alexishr_list_timesheets` | read | List timesheets |
| `alexishr_list_timesheet_entries` | read | List timesheet entries |
| `alexishr_usage_status` | meta | Usage status (free-tier meter) |
| `alexishr_request_feature` | meta | Request a missing feature |
| `alexishr_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `alexishr_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/alexishr/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `alexishr_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `alexishr_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `alexishr_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
