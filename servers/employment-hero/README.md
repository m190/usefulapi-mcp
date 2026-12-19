# Employment Hero MCP by usefulapi

Use your [Employment Hero](https://employmenthero.com) account from Claude, Cursor, or any MCP client. Read employees, leave, rostered shifts, timesheets, teams and departments, with no changes to your data. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://employment-hero.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://employment-hero.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http employment-hero https://employment-hero.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=employment-hero&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Femployment-hero.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "employment-hero": {
      "url": "https://employment-hero.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Employment Hero account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/employment-hero/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to Employment Hero and approve access.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `employmenthero_get_user_info` | read | Get the signed-in user and organisations |
| `employmenthero_list_organisations` | read | List organisations |
| `employmenthero_get_organisation` | read | Get an organisation |
| `employmenthero_list_employees` | read | List employees |
| `employmenthero_get_employee` | read | Get an employee |
| `employmenthero_list_leave_requests` | read | List leave requests |
| `employmenthero_get_leave_request` | read | Get a leave request |
| `employmenthero_list_leave_balances` | read | List leave balances |
| `employmenthero_list_rostered_shifts` | read | List rostered shifts |
| `employmenthero_list_timesheet_entries` | read | List timesheet entries |
| `employmenthero_list_teams` | read | List teams |
| `employmenthero_list_departments` | read | List departments |
| `employmenthero_usage_status` | meta | Usage status (free-tier meter) |
| `employmenthero_request_feature` | meta | Request a missing feature |
| `employmenthero_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `employmenthero_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/employment-hero/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `employmenthero_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `employmenthero_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `employmenthero_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
