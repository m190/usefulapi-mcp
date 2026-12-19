# Clear Books MCP by usefulapi

Use your [Clear Books](https://www.clearbooks.co.uk) account from Claude, Cursor, or any MCP client. Read invoices, bills, payments, the ledger and the trial balance, and create customers, suppliers, quotes and sales invoices. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://clear-books.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://clear-books.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http clear-books https://clear-books.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=clear-books&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fclear-books.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "clear-books": {
      "url": "https://clear-books.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you enter your own Clear Books app's client ID and secret, then sign in with your Clear Books account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/clear-books/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **your Clear Books app client ID and client secret** (create the app in the Clear Books developer portal, linked from www.clearbooks.co.uk/support/api). Then you sign in to Clear Books and approve access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `clearbooks_list_businesses` | read | List businesses |
| `clearbooks_get_business` | read | Get business |
| `clearbooks_list_account_codes` | read | List account codes |
| `clearbooks_list_bank_accounts` | read | List bank accounts |
| `clearbooks_list_vat_treatments` | read | List VAT treatments |
| `clearbooks_list_vat_rates` | read | List VAT rates |
| `clearbooks_list_customers` | read | List customers |
| `clearbooks_get_customer` | read | Get customer |
| `clearbooks_list_suppliers` | read | List suppliers |
| `clearbooks_get_supplier` | read | Get supplier |
| `clearbooks_list_sales_documents` | read | List sales documents |
| `clearbooks_get_sales_document` | read | Get sales document |
| `clearbooks_list_purchase_documents` | read | List purchase documents |
| `clearbooks_get_purchase_document` | read | Get purchase document |
| `clearbooks_list_payments` | read | List payments |
| `clearbooks_get_payment` | read | Get payment |
| `clearbooks_list_allocations` | read | List allocations |
| `clearbooks_list_stock_items` | read | List stock items |
| `clearbooks_get_stock_item` | read | Get stock item |
| `clearbooks_list_transactions` | read | List transactions |
| `clearbooks_get_general_ledger` | read | Get general ledger |
| `clearbooks_get_trial_balance` | read | Get trial balance |
| `clearbooks_create_customer` | **write** | Create customer |
| `clearbooks_create_supplier` | **write** | Create supplier |
| `clearbooks_create_quote` | **write** | Create quote |
| `clearbooks_create_sales_invoice` | **write** | Create sales invoice |
| `clearbooks_usage_status` | meta | Usage status (free-tier meter) |
| `clearbooks_request_feature` | meta | Request a missing feature |
| `clearbooks_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `clearbooks_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/clear-books/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `clearbooks_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `clearbooks_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `clearbooks_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
