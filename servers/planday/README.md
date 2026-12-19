# Planday MCP by usefulapi

Use your [Planday](https://www.planday.com) account from Claude, Cursor, or any MCP client. It reads schedules, shifts, employees and absences, and it can create draft shifts and decide absence requests. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://planday.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://planday.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http planday https://planday.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=planday&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fplanday.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "planday": {
      "url": "https://planday.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Planday credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/planday/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **App ID** and a **Token** from a Planday API app (a portal Administrator creates it under **Settings → Integrations → API Access**, then clicks **Authorize**). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `planday_get_portal_info` | read | Get the portal information |
| `planday_list_departments` | read | List departments |
| `planday_list_employee_groups` | read | List employee groups |
| `planday_list_employees` | read | List employees |
| `planday_get_employee` | read | Get an employee |
| `planday_list_positions` | read | List positions |
| `planday_list_shift_types` | read | List shift types |
| `planday_list_shifts` | read | List shifts |
| `planday_get_shift` | read | Get a shift |
| `planday_get_schedule_day` | read | Get the schedule for a department |
| `planday_list_shift_swap_requests` | read | List shift swap requests |
| `planday_get_time_and_cost` | read | Get time and cost for a department |
| `planday_list_absence_types` | read | List absence types |
| `planday_list_absence_requests` | read | List absence requests |
| `planday_create_shift` | **write** | Create a shift |
| `planday_approve_absence_request` | **write** | Approve an absence request |
| `planday_deny_absence_request` | **write** | Deny an absence request |
| `planday_usage_status` | meta | Usage status (free-tier meter) |
| `planday_request_feature` | meta | Request a missing feature |
| `planday_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `planday_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/planday/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `planday_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `planday_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `planday_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
