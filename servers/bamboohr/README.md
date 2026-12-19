# BambooHR MCP by usefulapi

Use your [BambooHR](https://www.bamboohr.com) account from Claude, Cursor, or any MCP client. Read the employee directory, employee records, time off, saved reports and applicant data. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://bamboohr.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://bamboohr.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http bamboohr https://bamboohr.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=bamboohr&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbamboohr.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "bamboohr": {
      "url": "https://bamboohr.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your BambooHR account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/bamboohr/

<!-- connect:end (generated above, edit below) -->

On first connect you enter your **BambooHR subdomain** (the part before .bamboohr.com), then you sign in to BambooHR and approve access.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `bamboohr_get_company` | read | Get company |
| `bamboohr_get_employees_directory` | read | Get employee directory |
| `bamboohr_get_employee` | read | Get employee |
| `bamboohr_get_employee_table` | read | Get employee table |
| `bamboohr_list_fields` | read | List employee fields |
| `bamboohr_list_time_off_types` | read | List time-off types |
| `bamboohr_list_time_off_requests` | read | List time-off requests |
| `bamboohr_list_whos_out` | read | List who is out |
| `bamboohr_get_time_off_balance` | read | Get time-off balance |
| `bamboohr_get_report` | read | Get saved report |
| `bamboohr_approve_time_off_request` | **write** | Approve time-off request |
| `bamboohr_deny_time_off_request` | **write** | Deny time-off request |
| `bamboohr_list_job_applications` | read | List job applications |
| `bamboohr_usage_status` | meta | Usage status (free-tier meter) |
| `bamboohr_request_feature` | meta | Request a missing feature |
| `bamboohr_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `bamboohr_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/bamboohr/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `bamboohr_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `bamboohr_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `bamboohr_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
