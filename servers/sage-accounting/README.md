# Sage Accounting MCP by usefulapi

Use your [Sage Accounting](https://www.sage.com) account from Claude, Cursor, or any MCP client. It reads contacts, invoices, bills, ledger and bank accounts, products and tax rates, and creates contacts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sage-accounting.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sage-accounting.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sage-accounting https://sage-accounting.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sage-accounting&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsage-accounting.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sage-accounting": {
      "url": "https://sage-accounting.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Sage Accounting account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sage-accounting/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to Sage Accounting and approve access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sageaccounting_list_businesses` | read | List businesses |
| `sageaccounting_get_lead_business` | read | Get the lead business |
| `sageaccounting_list_contacts` | read | List contacts |
| `sageaccounting_get_contact` | read | Get a contact |
| `sageaccounting_list_sales_invoices` | read | List sales invoices |
| `sageaccounting_get_sales_invoice` | read | Get a sales invoice |
| `sageaccounting_list_purchase_invoices` | read | List purchase invoices |
| `sageaccounting_get_purchase_invoice` | read | Get a purchase invoice |
| `sageaccounting_list_ledger_accounts` | read | List ledger accounts |
| `sageaccounting_list_bank_accounts` | read | List bank accounts |
| `sageaccounting_list_products` | read | List products |
| `sageaccounting_list_services` | read | List services |
| `sageaccounting_list_tax_rates` | read | List tax rates |
| `sageaccounting_list_contact_types` | read | List contact types |
| `sageaccounting_get_financial_settings` | read | Get financial settings |
| `sageaccounting_create_contact` | **write** | Create a contact |
| `sageaccounting_usage_status` | meta | Usage status (free-tier meter) |
| `sageaccounting_request_feature` | meta | Request a missing feature |
| `sageaccounting_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sageaccounting_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sage-accounting/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sageaccounting_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sageaccounting_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sageaccounting_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
