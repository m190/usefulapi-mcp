# Zuper MCP by usefulapi

Use your [Zuper](https://www.zuper.co) account from Claude, Cursor, or any MCP client. Read jobs, customers, properties, quotes, invoices, assets and projects, and create or update jobs and customers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://zuper.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://zuper.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http zuper https://zuper.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=zuper&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fzuper.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "zuper": {
      "url": "https://zuper.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Zuper credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/zuper/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Zuper company login name** (the name you sign in with) and a **Zuper API key** (Settings → Account → API Keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `zuper_list_jobs` | read | List jobs |
| `zuper_get_job` | read | Get a job |
| `zuper_get_job_timelog_summary` | read | Get job time summary |
| `zuper_list_recurring_jobs` | read | List recurring jobs |
| `zuper_list_customers` | read | List customers |
| `zuper_get_customer` | read | Get a customer |
| `zuper_list_properties` | read | List properties |
| `zuper_get_property` | read | Get a property |
| `zuper_list_organizations` | read | List organizations |
| `zuper_get_organization` | read | Get an organization |
| `zuper_list_users` | read | List users |
| `zuper_get_user` | read | Get a user |
| `zuper_get_user_work_hours` | read | Get user work hours |
| `zuper_get_user_teams` | read | Get user teams |
| `zuper_list_assets` | read | List assets |
| `zuper_get_asset` | read | Get an asset |
| `zuper_get_asset_history` | read | Get asset history |
| `zuper_list_quotes` | read | List quotes |
| `zuper_get_quote` | read | Get a quote |
| `zuper_list_invoices` | read | List invoices |
| `zuper_get_invoice` | read | Get an invoice |
| `zuper_list_parts` | read | List parts and products |
| `zuper_get_part` | read | Get a part |
| `zuper_list_part_transactions` | read | List part transactions |
| `zuper_list_service_tasks` | read | List service tasks |
| `zuper_get_service_task` | read | Get a service task |
| `zuper_list_requests` | read | List requests |
| `zuper_get_request` | read | Get a request |
| `zuper_list_projects` | read | List projects |
| `zuper_get_project` | read | Get a project |
| `zuper_list_project_phases` | read | List project phases |
| `zuper_create_job` | **write** | Create a job |
| `zuper_update_job` | **write** | Update a job |
| `zuper_update_job_status` | **write** | Update job status |
| `zuper_create_customer` | **write** | Create a customer |
| `zuper_update_customer` | **write** | Update a customer |
| `zuper_usage_status` | meta | Usage status (free-tier meter) |
| `zuper_request_feature` | meta | Request a missing feature |
| `zuper_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `zuper_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/zuper/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `zuper_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `zuper_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `zuper_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
