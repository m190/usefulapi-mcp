# Blikk MCP by usefulapi

Use your [Blikk](https://www.blikk.se) account from Claude, Cursor, or any MCP client. Read contacts, projects, tasks, time reports, invoices and offers, and create time reports and tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://blikk.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://blikk.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http blikk https://blikk.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=blikk&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fblikk.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "blikk": {
      "url": "https://blikk.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Blikk credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/blikk/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **application ID** and an **application secret** (in Blikk: cog icon → Integrationer → API-applikationer → Lägg till; only an administrator can create it). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `blikk_list_contacts` | read | List contacts |
| `blikk_get_contact` | read | Get a contact |
| `blikk_list_projects` | read | List projects |
| `blikk_get_project` | read | Get a project |
| `blikk_get_project_by_number` | read | Get a project by order number |
| `blikk_get_project_time_calculation` | read | Get project time totals |
| `blikk_list_tasks` | read | List tasks |
| `blikk_list_time_reports` | read | List time reports |
| `blikk_get_time_report` | read | Get a time report |
| `blikk_create_time_report` | **write** | Create a time report |
| `blikk_create_task` | **write** | Create a task |
| `blikk_list_invoices` | read | List invoices |
| `blikk_get_invoice` | read | Get an invoice |
| `blikk_list_opportunities` | read | List opportunities |
| `blikk_list_offers` | read | List offers |
| `blikk_list_users` | read | List users |
| `blikk_list_activities` | read | List activities |
| `blikk_list_time_codes` | read | List time codes |
| `blikk_list_articles` | read | List articles |
| `blikk_usage_status` | meta | Usage status (free-tier meter) |
| `blikk_request_feature` | meta | Request a missing feature |
| `blikk_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `blikk_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/blikk/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `blikk_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `blikk_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `blikk_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
