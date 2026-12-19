# Money S3 MCP by usefulapi

Use your [Money S3](https://moneys3.eu) account from Claude, Cursor, or any MCP client. Read invoices, receivables, liabilities, stock and bank documents, and add companies to the address book. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://money-s5.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://money-s5.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http money-s5 https://money-s5.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=money-s5&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmoney-s5.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "money-s5": {
      "url": "https://money-s5.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Money S3 credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/money-s5/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **API domain** (the name you chose when the API was installed), plus the **Client ID** and **Client Secret** from Money S3 → Tools → S3Api → API keys (the API module must be bought). An **Agenda GUID** is needed only when the key sees several agendas. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `moneys5_list_agendas` | read | List agendas |
| `moneys5_list_issued_invoices` | read | List issued invoices |
| `moneys5_get_issued_invoice` | read | Get issued invoice |
| `moneys5_list_received_invoices` | read | List received invoices |
| `moneys5_list_receivables` | read | List receivables |
| `moneys5_list_liabilities` | read | List liabilities |
| `moneys5_list_companies` | read | List companies |
| `moneys5_list_articles` | read | List stock cards |
| `moneys5_list_warehouse_stocks` | read | List warehouse stock levels |
| `moneys5_list_bank_statements` | read | List bank documents |
| `moneys5_list_cash_vouchers` | read | List cash vouchers |
| `moneys5_get_import_status` | read | Get import status |
| `moneys5_create_company` | **write** | Create company |
| `moneys5_receivables_aging_report` | read | Receivables aging report |
| `moneys5_usage_status` | meta | Usage status (free-tier meter) |
| `moneys5_request_feature` | meta | Request a missing feature |
| `moneys5_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `moneys5_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/money-s5/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `moneys5_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `moneys5_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `moneys5_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
