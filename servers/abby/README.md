# Abby MCP by usefulapi

Use your [Abby](https://abby.fr) account from Claude, Cursor, or any MCP client. Read invoices, contacts, organizations, suppliers, payments and accounts, and create contacts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://abby.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://abby.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http abby https://abby.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=abby&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fabby.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "abby": {
      "url": "https://abby.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Abby credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/abby/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **Abby API key** (Abby → Settings → Integrations; it starts with suk_ and Abby shows it only once). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `abby_get_company` | read | Get company |
| `abby_list_documents` | read | List billing documents |
| `abby_get_document` | read | Get billing document |
| `abby_list_contacts` | read | List contacts |
| `abby_get_contact` | read | Get contact |
| `abby_list_organizations` | read | List organizations |
| `abby_get_organization` | read | Get organization |
| `abby_list_products` | read | List catalog products |
| `abby_get_product` | read | Get catalog product |
| `abby_list_opportunities` | read | List opportunities |
| `abby_get_opportunity` | read | Get opportunity |
| `abby_list_tasks` | read | List tasks |
| `abby_list_suppliers` | read | List suppliers |
| `abby_list_purchases` | read | List purchase register entries |
| `abby_list_received_invoices` | read | List received supplier invoices |
| `abby_list_accounting_accounts` | read | List accounting accounts |
| `abby_get_bank_transaction` | read | Get bank transaction |
| `abby_list_invoice_payments` | read | List payments of an invoice |
| `abby_create_contact` | **write** | Create contact |
| `abby_usage_status` | meta | Usage status (free-tier meter) |
| `abby_request_feature` | meta | Request a missing feature |
| `abby_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `abby_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/abby/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `abby_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `abby_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `abby_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
