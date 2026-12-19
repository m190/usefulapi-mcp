# Flexie CRM MCP by usefulapi

Use your [Flexie CRM](https://flexie.io) account from Claude, Cursor, or any MCP client. It reads contacts, leads, deals, cases and tasks, and it creates or updates records in your workspace. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://flexie-crm.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://flexie-crm.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http flexie-crm https://flexie-crm.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=flexie-crm&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fflexie-crm.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "flexie-crm": {
      "url": "https://flexie-crm.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Flexie CRM credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/flexie-crm/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **your workspace name** (the part before `.flexie.io`) and **a Flexie API key** (in Flexie, open **Settings → API Settings**). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `flexie_list_contacts` | read | List contacts |
| `flexie_get_contact` | read | Get a contact |
| `flexie_list_leads` | read | List leads |
| `flexie_get_lead` | read | Get a lead |
| `flexie_list_accounts` | read | List accounts |
| `flexie_get_account` | read | Get a account |
| `flexie_list_deals` | read | List deals |
| `flexie_get_deal` | read | Get a deal |
| `flexie_list_cases` | read | List cases |
| `flexie_get_case` | read | Get a case |
| `flexie_search_contacts` | read | Search contacts with a rule set |
| `flexie_list_tasks` | read | List tasks |
| `flexie_list_pipelines` | read | List pipelines |
| `flexie_list_stages` | read | List pipeline stages |
| `flexie_list_users` | read | List users |
| `flexie_list_reports` | read | List reports |
| `flexie_get_report_data` | read | Get a report's data |
| `flexie_create_contact` | **write** | Create a contact |
| `flexie_create_lead` | **write** | Create a lead |
| `flexie_update_deal` | **write** | Update a deal |
| `flexie_create_note` | **write** | Add a note to a record |
| `flexie_create_task` | **write** | Create a task |
| `flexie_complete_task` | **write** | Complete a task |
| `flexie_usage_status` | meta | Usage status (free-tier meter) |
| `flexie_request_feature` | meta | Request a missing feature |
| `flexie_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `flexie_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/flexie-crm/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `flexie_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `flexie_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `flexie_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
