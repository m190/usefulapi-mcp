# Odoo MCP by usefulapi

Use your [Odoo](https://www.odoo.com) account from Claude, Cursor, or any MCP client. Read contacts, invoices, products and sales orders, create draft invoices, and age open receivables. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://odoo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://odoo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http odoo https://odoo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=odoo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fodoo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "odoo": {
      "url": "https://odoo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Odoo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/odoo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Odoo Online host** (for example mycompany.odoo.com), an **Odoo API key** from Preferences → Account Security → New API Key, and an optional **database name**; the database must run Odoo 19 or later on the Odoo Custom plan. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `odoo_list_partners` | read | List contacts |
| `odoo_get_partner` | read | Get contact |
| `odoo_list_invoices` | read | List invoices |
| `odoo_get_invoice` | read | Get invoice |
| `odoo_list_invoice_lines` | read | List invoice lines |
| `odoo_list_products` | read | List products |
| `odoo_list_sales_orders` | read | List sales orders |
| `odoo_create_draft_invoice` | **write** | Create draft invoice |
| `odoo_receivables_aging_report` | read | Receivables aging report |
| `odoo_usage_status` | meta | Usage status (free-tier meter) |
| `odoo_request_feature` | meta | Request a missing feature |
| `odoo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `odoo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/odoo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `odoo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `odoo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `odoo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
