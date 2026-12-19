# Tidely MCP by usefulapi

Use your [Tidely](https://www.tidely.com) account from Claude, Cursor, or any MCP client. Read cash flow forecasts, invoices, categories and bank accounts, and create invoices and categories, update invoices or add bank transactions. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://tidely.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://tidely.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http tidely https://tidely.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=tidely&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftidely.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "tidely": {
      "url": "https://tidely.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Tidely credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/tidely/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Tidely API key**, created in the Tidely app under Settings → API Keys with the permissions you pick. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `tidely_list_companies` | read | List companies |
| `tidely_get_company` | read | Get company |
| `tidely_list_scenarios` | read | List scenarios |
| `tidely_get_scenario` | read | Get scenario |
| `tidely_get_cashflow` | read | Get cash flow |
| `tidely_list_invoices` | read | List invoices |
| `tidely_get_invoice` | read | Get invoice |
| `tidely_list_categories` | read | List categories |
| `tidely_get_category` | read | Get category |
| `tidely_list_bank_accounts` | read | List bank accounts |
| `tidely_get_bank_account` | read | Get bank account |
| `tidely_get_bank_account_balances` | read | Get bank account balances |
| `tidely_list_bank_account_transactions` | read | List bank account transactions |
| `tidely_get_bank_account_transaction` | read | Get bank account transaction |
| `tidely_create_category` | **write** | Create category |
| `tidely_create_invoice` | **write** | Create invoice |
| `tidely_update_invoice` | **write** | Update invoice |
| `tidely_create_bank_account_transaction` | **write** | Create bank account transaction |
| `tidely_usage_status` | meta | Usage status (free-tier meter) |
| `tidely_request_feature` | meta | Request a missing feature |
| `tidely_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `tidely_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/tidely/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `tidely_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `tidely_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `tidely_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
