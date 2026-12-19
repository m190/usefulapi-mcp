# OutSmart MCP by usefulapi

Use your [OutSmart](https://out-smart.com) account from Claude, Cursor, or any MCP client. Read work orders, customers, invoices and receivables, and create or mark work orders. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://outsmart.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://outsmart.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http outsmart https://outsmart.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=outsmart&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Foutsmart.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "outsmart": {
      "url": "https://outsmart.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your OutSmart credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/outsmart/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Token** and the **Software token** from the Custom API Connection settings in OutSmart (BackOffice → License Manager → Integrations; your account needs the paid Custom API Connection license). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `outsmart_list_workorders` | read | List work orders |
| `outsmart_get_workorder` | read | Get a work order |
| `outsmart_create_workorder` | **write** | Create a work order |
| `outsmart_mark_workorder_processed` | **write** | Mark a completed work order as handled |
| `outsmart_list_relations` | read | List relations (customers) |
| `outsmart_create_relation` | **write** | Create a relation (customer) |
| `outsmart_list_projects` | read | List projects |
| `outsmart_list_employees` | read | List employees |
| `outsmart_list_hours` | read | List timesheet hours |
| `outsmart_list_invoices` | read | List invoices |
| `outsmart_get_invoice` | read | Get an invoice |
| `outsmart_list_quotations` | read | List quotations |
| `outsmart_list_materials` | read | List materials |
| `outsmart_list_objects` | read | List objects (installations) |
| `outsmart_list_workstatusses` | read | List work statuses |
| `outsmart_list_worktypes` | read | List work types |
| `outsmart_receivables_report` | read | Receivables aging report |
| `outsmart_usage_status` | meta | Usage status (free-tier meter) |
| `outsmart_request_feature` | meta | Request a missing feature |
| `outsmart_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `outsmart_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/outsmart/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `outsmart_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `outsmart_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `outsmart_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
