# MOCO MCP by usefulapi

Use your [MOCO](https://mocoapp.com) account from Claude, Cursor, or any MCP client. Read time entries, projects, invoices, offers, deals and utilization reports. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://moco.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://moco.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http moco https://moco.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=moco&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmoco.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "moco": {
      "url": "https://moco.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your MOCO credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/moco/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **MOCO subdomain** (the acme part of acme.mocoapp.com) and a **MOCO API key** (a user key under Integrations on your profile, or an account key under Settings → Extensions → API & Webhooks). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `moco_get_profile` | read | Get my profile |
| `moco_list_users` | read | List users |
| `moco_get_user` | read | Get a user |
| `moco_list_companies` | read | List companies |
| `moco_get_company` | read | Get a company |
| `moco_list_contacts` | read | List contacts |
| `moco_list_projects` | read | List projects |
| `moco_get_project` | read | Get a project |
| `moco_get_project_report` | read | Get a project report |
| `moco_list_project_tasks` | read | List project tasks |
| `moco_list_project_expenses` | read | List project expenses |
| `moco_list_activities` | read | List activities |
| `moco_get_activity` | read | Get an activity |
| `moco_get_utilization_report` | read | Get utilization report |
| `moco_get_planned_vs_tracked_report` | read | Get planned vs tracked report |
| `moco_list_offers` | read | List offers |
| `moco_list_deals` | read | List deals |
| `moco_list_invoices` | read | List invoices |
| `moco_get_invoice` | read | Get an invoice |
| `moco_list_invoice_payments` | read | List invoice payments |
| `moco_list_purchases` | read | List purchases |
| `moco_usage_status` | meta | Usage status (free-tier meter) |
| `moco_request_feature` | meta | Request a missing feature |
| `moco_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `moco_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/moco/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `moco_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `moco_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `moco_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
