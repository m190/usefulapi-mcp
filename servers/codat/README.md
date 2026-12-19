# Codat MCP by usefulapi

Read your customers' unified accounting data across QuickBooks, Xero and more from Claude, Cursor, or any MCP client. Hosted, no local install — connect with your Codat API key.

**Live endpoint:** `https://codat.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/codat

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://codat.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http codat https://codat.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=codat&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcodat.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "codat": {
      "url": "https://codat.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Codat credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/codat/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your Codat API key. It's validated, stored per-user, and scoped to you.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `codat_get_profile` | read | Get account profile |
| `codat_list_companies` | read | List companies |
| `codat_get_company` | read | Get a company |
| `codat_list_connections` | read | List data connections |
| `codat_get_connection` | read | Get a data connection |
| `codat_get_data_status` | read | Get data status |
| `codat_get_data_info` | read | Get accounting metadata |
| `codat_list_integrations` | read | List integrations |
| `codat_list_accounts` | read | List chart of accounts |
| `codat_list_invoices` | read | List invoices |
| `codat_get_invoice` | read | Get an invoice |
| `codat_list_bills` | read | List bills |
| `codat_list_bill_payments` | read | List bill payments |
| `codat_list_credit_notes` | read | List credit notes |
| `codat_list_customers` | read | List customers |
| `codat_list_suppliers` | read | List suppliers |
| `codat_list_payments` | read | List payments |
| `codat_list_journal_entries` | read | List journal entries |
| `codat_get_balance_sheet` | read | Get balance sheet |
| `codat_get_profit_and_loss` | read | Get profit & loss |
| `codat_get_cash_flow_statement` | read | Get cash flow statement |
| `codat_list_direct_costs` | read | List direct costs |
| `codat_list_account_transactions` | read | List account transactions |
| `codat_request` | read | Raw read request |
| `codat_create_company` | **write** | Create a company |
| `codat_create_connection` | **write** | Create a data connection |
| `codat_refresh_all_data` | **write** | Queue a full data refresh |
| `codat_refresh_data_type` | **write** | Queue a single dataset refresh |
| `codat_usage_status` | meta | Usage status (free-tier meter) |
| `codat_request_feature` | meta | Request a missing feature |
| `codat_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `codat_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/codat/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `codat_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `codat_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `codat_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
