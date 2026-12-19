# QuickBooks Time MCP by usefulapi

Use your [QuickBooks Time](https://quickbooks.intuit.com/time-tracking/) account from Claude, Cursor, or any MCP client. Read users, jobcodes, projects and timesheets, check who is on the clock, and add or change timesheets and add jobcodes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://quickbooks-time.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://quickbooks-time.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http quickbooks-time https://quickbooks-time.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=quickbooks-time&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fquickbooks-time.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "quickbooks-time": {
      "url": "https://quickbooks-time.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your QuickBooks Time credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/quickbooks-time/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **QuickBooks Time API access token** (an admin creates it under **Feature Add-ons → Manage Add-ons → API → Add a new application → Add Token**). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `quickbookstime_get_current_user` | read | Get the signed-in user |
| `quickbookstime_list_users` | read | List users |
| `quickbookstime_list_jobcodes` | read | List jobcodes |
| `quickbookstime_list_projects` | read | List projects |
| `quickbookstime_list_timesheets` | read | List timesheets |
| `quickbookstime_get_current_totals` | read | Get current totals |
| `quickbookstime_create_timesheet` | **write** | Create a timesheet |
| `quickbookstime_update_timesheet` | **write** | Update a timesheet |
| `quickbookstime_create_jobcode` | **write** | Create a jobcode |
| `quickbookstime_usage_status` | meta | Usage status (free-tier meter) |
| `quickbookstime_request_feature` | meta | Request a missing feature |
| `quickbookstime_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `quickbookstime_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/quickbooks-time/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `quickbookstime_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `quickbookstime_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `quickbookstime_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
