# Claritysoft CRM MCP by usefulapi

Use your [ClarityCRM](https://www.claritycrm.com) account from Claude, Cursor, or any MCP client. Read accounts, contacts, leads, opportunities, quotations, sales orders, invoices, products and activities, and create or update records. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://claritysoft-crm.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://claritysoft-crm.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http claritysoft-crm https://claritysoft-crm.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=claritysoft-crm&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fclaritysoft-crm.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "claritysoft-crm": {
      "url": "https://claritysoft-crm.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Claritysoft CRM credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/claritysoft-crm/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **ClarityCRM API key**, which you create in your ClarityCRM account settings. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `claritysoft_get_accounts` | read | Get accounts |
| `claritysoft_get_contacts` | read | Get contacts |
| `claritysoft_get_leads` | read | Get leads |
| `claritysoft_get_opportunities` | read | Get opportunities |
| `claritysoft_get_quotations` | read | Get quotations |
| `claritysoft_get_sales_orders` | read | Get sales orders |
| `claritysoft_get_invoices` | read | Get invoices |
| `claritysoft_get_products` | read | Get products |
| `claritysoft_get_activities` | read | Get activities |
| `claritysoft_create_account` | **write** | Create account |
| `claritysoft_update_account` | **write** | Update account |
| `claritysoft_create_opportunity` | **write** | Create opportunity |
| `claritysoft_update_lead` | **write** | Update lead |
| `claritysoft_update_activity` | **write** | Update activity |
| `claritysoft_usage_status` | meta | Usage status (free-tier meter) |
| `claritysoft_request_feature` | meta | Request a missing feature |
| `claritysoft_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `claritysoft_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/claritysoft-crm/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `claritysoft_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `claritysoft_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `claritysoft_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
