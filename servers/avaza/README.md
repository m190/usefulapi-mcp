# Avaza MCP by usefulapi

Use your [Avaza](https://www.avaza.com) account from Claude, Cursor, or any MCP client. Read projects, tasks, timesheets, invoices, payments, expenses and bills, and log time or add a customer company. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://avaza.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://avaza.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http avaza https://avaza.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=avaza&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Favaza.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "avaza": {
      "url": "https://avaza.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Avaza credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/avaza/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Avaza personal access token** (Settings → Manage Developer Apps → Add Personal Access Token; an account administrator creates it with the read_account scope). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `avaza_get_account` | read | Get account details |
| `avaza_list_users` | read | List users |
| `avaza_list_companies` | read | List customer companies |
| `avaza_get_company` | read | Get a customer company |
| `avaza_list_contacts` | read | List contacts |
| `avaza_get_contact` | read | Get a contact |
| `avaza_list_projects` | read | List projects |
| `avaza_get_project` | read | Get a project |
| `avaza_list_tasks` | read | List tasks |
| `avaza_get_task` | read | Get a task |
| `avaza_list_timesheets` | read | List timesheet entries |
| `avaza_get_timesheet` | read | Get a timesheet entry |
| `avaza_get_uninvoiced_summary` | read | Get uninvoiced work summary |
| `avaza_list_invoices` | read | List invoices |
| `avaza_get_invoice` | read | Get an invoice |
| `avaza_list_payments` | read | List customer payments |
| `avaza_list_estimates` | read | List estimates |
| `avaza_list_expenses` | read | List expenses |
| `avaza_list_bills` | read | List supplier bills |
| `avaza_create_company` | **write** | Create a customer company |
| `avaza_create_timesheet_entry` | **write** | Log time |
| `avaza_usage_status` | meta | Usage status (free-tier meter) |
| `avaza_request_feature` | meta | Request a missing feature |
| `avaza_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `avaza_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/avaza/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `avaza_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `avaza_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `avaza_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
