# FlowAccount MCP by usefulapi

Use your [FlowAccount](https://www.flowaccount.com) account from Claude, Cursor, or any MCP client. Read documents, contacts, products and the chart of accounts, and create or update contacts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://flowaccount.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://flowaccount.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http flowaccount https://flowaccount.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=flowaccount&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fflowaccount.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "flowaccount": {
      "url": "https://flowaccount.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your FlowAccount credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/flowaccount/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **client ID** and **client secret** that FlowAccount issues when your company gets OpenAPI access (request it at form.flowaccount.com/request-openapi). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `flowaccount_get_company_info` | read | Get company information |
| `flowaccount_list_quotations` | read | List quotations |
| `flowaccount_list_billing_notes` | read | List billing notes |
| `flowaccount_list_tax_invoices` | read | List tax invoices |
| `flowaccount_list_receipts` | read | List receipts |
| `flowaccount_list_cash_invoices` | read | List cash invoices |
| `flowaccount_list_purchase_orders` | read | List purchase orders |
| `flowaccount_list_receiving_inventory` | read | List receiving inventory |
| `flowaccount_list_expenses` | read | List expenses |
| `flowaccount_list_withholding_taxes` | read | List withholding taxes |
| `flowaccount_get_quotation` | read | Get a quotation |
| `flowaccount_get_tax_invoice` | read | Get a tax invoice |
| `flowaccount_get_receipt` | read | Get a receipt |
| `flowaccount_get_expense` | read | Get an expense |
| `flowaccount_list_expense_categories` | read | List expense categories |
| `flowaccount_list_contacts` | read | List contacts |
| `flowaccount_get_contact` | read | Get a contact |
| `flowaccount_create_contact` | **write** | Create a contact |
| `flowaccount_update_contact` | **write** | Update a contact |
| `flowaccount_list_products` | read | List products |
| `flowaccount_list_product_masters` | read | List product masters |
| `flowaccount_list_chart_of_accounts` | read | List chart of accounts |
| `flowaccount_list_bank_accounts` | read | List bank accounts |
| `flowaccount_usage_status` | meta | Usage status (free-tier meter) |
| `flowaccount_request_feature` | meta | Request a missing feature |
| `flowaccount_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `flowaccount_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/flowaccount/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `flowaccount_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `flowaccount_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `flowaccount_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
