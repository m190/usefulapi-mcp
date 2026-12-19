# Keka MCP by usefulapi

Use your [Keka](https://www.keka.com) account from Claude, Cursor, or any MCP client. Read employees, departments, locations, groups, leave types, leave balances, leave requests and attendance records. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://keka.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://keka.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http keka https://keka.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=keka&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fkeka.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "keka": {
      "url": "https://keka.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Keka credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/keka/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **company subdomain** (for example `acme` for acme.keka.com), the **environment** (production or sandbox), and the **client ID**, **client secret** and **API key** (created by the Global admin under Global admin settings → Integrations & Automation → API access). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `keka_list_employees` | read | List employees |
| `keka_get_employee` | read | Get an employee |
| `keka_list_departments` | read | List departments |
| `keka_list_locations` | read | List locations |
| `keka_list_job_titles` | read | List job titles |
| `keka_list_groups` | read | List groups |
| `keka_list_leave_types` | read | List leave types |
| `keka_list_leave_balances` | read | List leave balances |
| `keka_list_leave_requests` | read | List leave requests |
| `keka_list_attendance_records` | read | List attendance records |
| `keka_usage_status` | meta | Usage status (free-tier meter) |
| `keka_request_feature` | meta | Request a missing feature |
| `keka_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `keka_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/keka/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `keka_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `keka_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `keka_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
