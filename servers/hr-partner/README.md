# HR Partner MCP by usefulapi

Use your [HR Partner](https://www.hrpartner.io) account from Claude, Cursor, or any MCP client. It reads employees, leave, absences, timesheets, goals and job listings, and never writes to HR Partner. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://hr-partner.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hr-partner.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hr-partner https://hr-partner.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hr-partner&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhr-partner.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hr-partner": {
      "url": "https://hr-partner.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your HR Partner credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hr-partner/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **company API key**, from HR Partner under Setup → Configure → Integrations, with **API access** switched on. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hrpartner_get_company` | read | Get company details |
| `hrpartner_list_employees` | read | List employees |
| `hrpartner_get_employee` | read | Get an employee |
| `hrpartner_list_leave_requests` | read | List leave requests |
| `hrpartner_get_leave_request` | read | Get a leave request |
| `hrpartner_list_leave_balances` | read | List leave balances |
| `hrpartner_list_absences` | read | List absences |
| `hrpartner_list_timesheets` | read | List timesheets |
| `hrpartner_list_jobs` | read | List job listings |
| `hrpartner_get_job` | read | Get a job listing |
| `hrpartner_list_applicants` | read | List applicants |
| `hrpartner_get_applicant` | read | Get an applicant |
| `hrpartner_list_goals` | read | List goals |
| `hrpartner_list_reviews` | read | List performance reviews |
| `hrpartner_list_checklists` | read | List onboarding checklists |
| `hrpartner_list_training` | read | List training |
| `hrpartner_list_company_holidays` | read | List company holidays |
| `hrpartner_list_lookup_values` | read | List lookup values |
| `hrpartner_usage_status` | meta | Usage status (free-tier meter) |
| `hrpartner_request_feature` | meta | Request a missing feature |
| `hrpartner_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hrpartner_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hr-partner/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hrpartner_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hrpartner_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hrpartner_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
