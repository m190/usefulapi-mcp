# Jortt MCP by usefulapi

Use your [Jortt](https://www.jortt.nl) account from Claude, Cursor, or any MCP client. Read invoices, estimates, expenses, receipts, bank transactions, and profit and loss and balance reports. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://jortt.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://jortt.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http jortt https://jortt.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=jortt&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fjortt.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "jortt": {
      "url": "https://jortt.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Jortt credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/jortt/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **client ID** and a **client secret** of an OAuth application you register in your Jortt account (allow `organizations:read`, plus the read scopes for the features you want: invoices, estimates, expenses, receipts, financing, reports or customers). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `jortt_list_organizations` | read | List organizations |
| `jortt_list_invoices` | read | List invoices |
| `jortt_get_invoice` | read | Get invoice |
| `jortt_list_invoice_payment_sources` | read | List invoice payment sources |
| `jortt_list_estimates` | read | List estimates |
| `jortt_get_estimate` | read | Get estimate |
| `jortt_get_estimate_pdf_url` | read | Get estimate PDF link |
| `jortt_list_expenses` | read | List expenses |
| `jortt_get_expense` | read | Get expense |
| `jortt_list_cost_ledger_accounts` | read | List cost ledger accounts |
| `jortt_list_receipts` | read | List receipts |
| `jortt_get_receipt` | read | Get receipt |
| `jortt_get_receipt_download_url` | read | Get receipt download link |
| `jortt_list_bank_accounts` | read | List bank accounts |
| `jortt_list_bank_transactions` | read | List bank transactions |
| `jortt_profit_and_loss_report` | read | Profit and loss report |
| `jortt_balance_report` | read | Balance report |
| `jortt_list_customer_vat_percentages` | read | List customer VAT percentages |
| `jortt_usage_status` | meta | Usage status (free-tier meter) |
| `jortt_request_feature` | meta | Request a missing feature |
| `jortt_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `jortt_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/jortt/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `jortt_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `jortt_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `jortt_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
