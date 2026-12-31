# Wafeq MCP by usefulapi

Use your [Wafeq](https://www.wafeq.com) account from Claude, Cursor, or any MCP client. Read invoices, bills, contacts and ledger lines, and create draft invoices and contacts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://wafeq.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://wafeq.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http wafeq https://wafeq.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=wafeq&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwafeq.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "wafeq": {
      "url": "https://wafeq.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Wafeq credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/wafeq/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Wafeq API key** (Settings → API Keys; one key connects one organization). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `wafeq_list_invoices` | read | List invoices |
| `wafeq_get_invoice` | read | Get an invoice |
| `wafeq_list_invoice_line_items` | read | List invoice line items |
| `wafeq_list_contacts` | read | List contacts |
| `wafeq_get_contact` | read | Get a contact |
| `wafeq_list_bills` | read | List bills |
| `wafeq_get_bill` | read | Get a bill |
| `wafeq_list_payments` | read | List payments |
| `wafeq_list_items` | read | List items |
| `wafeq_list_accounts` | read | List accounts |
| `wafeq_list_tax_rates` | read | List tax rates |
| `wafeq_get_organization_profile` | read | Get the organization profile |
| `wafeq_list_journal_line_items` | read | List journal lines |
| `wafeq_create_contact` | **write** | Create a contact |
| `wafeq_create_invoice` | **write** | Create a draft invoice |
| `wafeq_list_credit_notes` | read | List credit notes |
| `wafeq_get_credit_note` | read | Get a credit note |
| `wafeq_list_debit_notes` | read | List debit notes |
| `wafeq_get_debit_note` | read | Get a debit note |
| `wafeq_list_quotes` | read | List quotes |
| `wafeq_get_quote` | read | Get a quote |
| `wafeq_create_quote` | **write** | Create a draft quote |
| `wafeq_list_expenses` | read | List expenses |
| `wafeq_get_expense` | read | Get an expense |
| `wafeq_list_bank_accounts` | read | List bank accounts |
| `wafeq_get_bank_account` | read | Get a bank account |
| `wafeq_list_bank_ledger_transactions` | read | List bank ledger transactions |
| `wafeq_get_bank_ledger_transaction` | read | Get a bank ledger transaction |
| `wafeq_list_bank_statement_transactions` | read | List bank statement transactions |
| `wafeq_get_bank_statement_transaction` | read | Get a bank statement transaction |
| `wafeq_list_manual_journals` | read | List manual journals |
| `wafeq_get_manual_journal` | read | Get a manual journal |
| `wafeq_list_projects` | read | List projects |
| `wafeq_get_project` | read | Get a project |
| `wafeq_list_cost_centers` | read | List cost centers |
| `wafeq_get_cost_center` | read | Get a cost center |
| `wafeq_list_branches` | read | List branches |
| `wafeq_get_branch` | read | Get a branch |
| `wafeq_list_purchase_orders` | read | List purchase orders |
| `wafeq_get_purchase_order` | read | Get a purchase order |
| `wafeq_get_trial_balance` | read | Get the trial balance |
| `wafeq_get_profit_and_loss` | read | Get the profit and loss report |
| `wafeq_get_balance_sheet` | read | Get the balance sheet |
| `wafeq_create_bill` | **write** | Create a draft bill |
| `wafeq_usage_status` | meta | Usage status (free-tier meter) |
| `wafeq_request_feature` | meta | Request a missing feature |
| `wafeq_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `wafeq_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/wafeq/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `wafeq_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `wafeq_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `wafeq_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
