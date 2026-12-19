# Kickserv MCP by usefulapi

Use [Kickserv](https://www.kickserv.com) from Claude, Cursor, or any MCP client — look up customers, jobs, notes and time entries, and create or update customers, jobs, tasks, notes, time and charges.
Hosted, no local install: connect with your own Kickserv credentials.

**Live endpoint:** `https://kickserv.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/kickserv

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://kickserv.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http kickserv https://kickserv.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=kickserv&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fkickserv.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "kickserv": {
      "url": "https://kickserv.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Kickserv credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/kickserv/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Kickserv account slug** (from app.kickserv.com/<slug>) and **employee API token** (My Account > API token).
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `kickserv_list_customers` | read | List customers |
| `kickserv_get_customer` | read | Get a customer |
| `kickserv_list_customer_jobs` | read | List a customer's jobs |
| `kickserv_list_jobs` | read | List jobs |
| `kickserv_get_job` | read | Get a job |
| `kickserv_list_customer_notes` | read | List a customer's notes |
| `kickserv_list_job_notes` | read | List a job's notes |
| `kickserv_list_job_time_entries` | read | List a job's time entries |
| `kickserv_get_task` | read | Get a task |
| `kickserv_list_employees` | read | List employees |
| `kickserv_list_items` | read | List items |
| `kickserv_create_customer` | **write** | Create a customer |
| `kickserv_update_customer` | **write** | Update a customer |
| `kickserv_add_customer_note` | **write** | Add a note to a customer |
| `kickserv_create_job` | **write** | Create a job |
| `kickserv_update_job` | **write** | Update a job |
| `kickserv_add_job_note` | **write** | Add a note to a job |
| `kickserv_create_task` | **write** | Create a task |
| `kickserv_log_time_entry` | **write** | Log time on a job |
| `kickserv_add_job_charge` | **write** | Add a charge to a job |
| `kickserv_usage_status` | meta | Usage status (free-tier meter) |
| `kickserv_request_feature` | meta | Request a missing feature |
| `kickserv_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `kickserv_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/kickserv/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `kickserv_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `kickserv_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `kickserv_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Kickserv.
