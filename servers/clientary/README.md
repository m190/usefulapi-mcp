# Clientary MCP by usefulapi

Use your [Clientary](https://www.clientary.com) account from Claude, Cursor, or any MCP client. Read clients, invoices, payments, estimates, contracts, projects and reports, without changing any data. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://clientary.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://clientary.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http clientary https://clientary.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=clientary&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fclientary.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "clientary": {
      "url": "https://clientary.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Clientary credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/clientary/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Clientary account subdomain** (the part before `.clientary.com`) and your **Clientary API token**, created with **Generate API Token** in your Clientary user profile. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `clientary_list_clients` | read | List clients |
| `clientary_get_client` | read | Get a client |
| `clientary_list_contacts` | read | List contacts |
| `clientary_list_invoices` | read | List invoices |
| `clientary_get_invoice` | read | Get an invoice |
| `clientary_list_payments` | read | List payments |
| `clientary_get_reports_summary` | read | Get the summary report |
| `clientary_list_estimates` | read | List estimates |
| `clientary_list_proposals` | read | List proposals |
| `clientary_get_proposal` | read | Get a proposal |
| `clientary_list_contracts` | read | List contracts |
| `clientary_get_contract` | read | Get a contract |
| `clientary_list_projects` | read | List projects |
| `clientary_get_project` | read | Get a project |
| `clientary_list_project_hours` | read | List project hours |
| `clientary_list_expenses` | read | List expenses |
| `clientary_list_leads` | read | List leads |
| `clientary_list_tasks` | read | List tasks |
| `clientary_list_staff` | read | List staff |
| `clientary_get_staff` | read | Get a staff user |
| `clientary_usage_status` | meta | Usage status (free-tier meter) |
| `clientary_request_feature` | meta | Request a missing feature |
| `clientary_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `clientary_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/clientary/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `clientary_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `clientary_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `clientary_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
