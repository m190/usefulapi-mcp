# CMap MCP by usefulapi

Use your [CMap](https://www.cmaphq.com) account from Claude, Cursor, or any MCP client. Read projects, timesheets, expenses, invoices, contacts and time off from a CMap tenant, read-only. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://cmap.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://cmap.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http cmap https://cmap.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=cmap&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcmap.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "cmap": {
      "url": "https://cmap.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your CMap credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/cmap/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **client ID**, a **client secret** and an optional **tenant ID** (the client ID and secret come from a Client Credentials application that a CMap admin creates under Admin → Users & Security → Client Application Management; leave the tenant ID empty when the application reaches one tenant, or otherwise use the Id of the tenant that the application reaches). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `cmap_list_tenants` | read | List tenants |
| `cmap_get_tenant_info` | read | Get tenant info |
| `cmap_get_current_user` | read | Get current user |
| `cmap_list_users` | read | List users |
| `cmap_get_user_figures` | read | Get user figures |
| `cmap_list_companies` | read | List companies |
| `cmap_get_company` | read | Get company |
| `cmap_list_company_addresses` | read | List company addresses |
| `cmap_list_contacts` | read | List contacts |
| `cmap_get_contact` | read | Get contact |
| `cmap_list_activities` | read | List activities |
| `cmap_get_activity` | read | Get activity |
| `cmap_list_projects` | read | List projects |
| `cmap_get_project` | read | Get project |
| `cmap_list_updated_projects` | read | List projects updated in a period |
| `cmap_get_project_rates` | read | Get project rates |
| `cmap_get_project_budget` | read | Get project budget section |
| `cmap_list_timesheets` | read | List timesheet entries |
| `cmap_get_timesheet_entry` | read | Get timesheet entry |
| `cmap_list_timesheet_tasks` | read | List timesheet tasks of a project |
| `cmap_list_timesheets_for_invoice` | read | List timesheet entries of an invoice |
| `cmap_list_expense_claims` | read | List expense claims |
| `cmap_get_expense_claim` | read | Get expense claim |
| `cmap_get_expense_item` | read | Get expense item |
| `cmap_list_expense_categories` | read | List expense categories |
| `cmap_list_unpaid_invoices` | read | List unpaid invoices |
| `cmap_list_invoices_for_import` | read | List invoices ready for import |
| `cmap_list_time_off` | read | List time off of all users |
| `cmap_list_my_time_off` | read | List my time off |
| `cmap_get_time_off` | read | Get time off |
| `cmap_get_time_off_allowance` | read | Get time-off allowance |
| `cmap_list_resources` | read | List reference data |
| `cmap_usage_status` | meta | Usage status (free-tier meter) |
| `cmap_request_feature` | meta | Request a missing feature |
| `cmap_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `cmap_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/cmap/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `cmap_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `cmap_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `cmap_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
