# Convenia MCP by usefulapi

Use your [Convenia](https://www.convenia.com.br) account from Claude, Cursor, or any MCP client. Read employees, absences, vacations, company structure and payroll runs, without changing any data. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://convenia.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://convenia.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http convenia https://convenia.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=convenia&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fconvenia.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "convenia": {
      "url": "https://convenia.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Convenia credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/convenia/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Convenia integration token**, created under **Configurações → API → Adicionar novo token** in Convenia. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `convenia_get_token_permissions` | read | Show token permissions |
| `convenia_list_employees` | read | List employees |
| `convenia_list_dismissed_employees` | read | List dismissed employees |
| `convenia_get_employee` | read | Get employee |
| `convenia_list_employee_absences` | read | List employee absences |
| `convenia_list_employee_dependents` | read | List employee dependents |
| `convenia_list_employee_salary_history` | read | List employee salary history |
| `convenia_list_employee_vacation_periods` | read | List vacation periods |
| `convenia_list_employee_vacation_requests` | read | List vacation requests |
| `convenia_list_employee_changes` | read | List employee profile changes |
| `convenia_list_absence_motives` | read | List absence motives |
| `convenia_list_departments` | read | List departments |
| `convenia_list_jobs` | read | List jobs |
| `convenia_list_cost_centers` | read | List cost centers |
| `convenia_list_payrolls` | read | List payrolls |
| `convenia_get_payroll` | read | Get payroll |
| `convenia_list_payroll_entries` | read | List payroll entries |
| `convenia_list_payroll_events` | read | List payroll events |
| `convenia_list_states` | read | List states |
| `convenia_list_cities` | read | List cities |
| `convenia_usage_status` | meta | Usage status (free-tier meter) |
| `convenia_request_feature` | meta | Request a missing feature |
| `convenia_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `convenia_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/convenia/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `convenia_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `convenia_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `convenia_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
