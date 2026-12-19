# Fergus MCP by usefulapi

Use your [Fergus](https://fergus.com) account from Claude, Cursor, or any MCP client. It reads jobs, quotes, customer invoices, enquiries and tasks, and it creates customers, tasks and notes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://fergus.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://fergus.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http fergus https://fergus.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=fergus&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffergus.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "fergus": {
      "url": "https://fergus.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Fergus credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/fergus/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Fergus Personal Access Token** (Fergus product settings → Personal Access Tokens). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `fergus_get_company` | read | Get company |
| `fergus_get_current_user` | read | Get current user |
| `fergus_list_users` | read | List users |
| `fergus_list_jobs` | read | List jobs |
| `fergus_get_job` | read | Get job |
| `fergus_list_job_phases` | read | List job phases |
| `fergus_get_job_financial_summary` | read | Get job financial summary |
| `fergus_list_quotes` | read | List quotes |
| `fergus_get_quote` | read | Get quote |
| `fergus_list_customers` | read | List customers |
| `fergus_get_customer` | read | Get customer |
| `fergus_list_customer_invoices` | read | List customer invoices |
| `fergus_get_customer_invoice` | read | Get customer invoice |
| `fergus_list_sites` | read | List sites |
| `fergus_list_contacts` | read | List contacts |
| `fergus_list_enquiries` | read | List enquiries |
| `fergus_get_enquiry` | read | Get enquiry |
| `fergus_list_tasks` | read | List tasks |
| `fergus_list_time_entries` | read | List time entries |
| `fergus_list_calendar_events` | read | List calendar events |
| `fergus_list_notes` | read | List notes |
| `fergus_list_pricebooks` | read | List pricebooks |
| `fergus_create_customer` | **write** | Create customer |
| `fergus_create_task` | **write** | Create task |
| `fergus_complete_task` | **write** | Complete task |
| `fergus_create_note` | **write** | Create note |
| `fergus_usage_status` | meta | Usage status (free-tier meter) |
| `fergus_request_feature` | meta | Request a missing feature |
| `fergus_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `fergus_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/fergus/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `fergus_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `fergus_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `fergus_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
