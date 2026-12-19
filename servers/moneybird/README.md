# Moneybird MCP by usefulapi

Use your [Moneybird](https://www.moneybird.com) account from Claude, Cursor, or any MCP client. It reads contacts, sales invoices, estimates, bank transactions, purchase invoices and ledgers, and it can create a contact. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://moneybird.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://moneybird.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http moneybird https://moneybird.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=moneybird&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmoneybird.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "moneybird": {
      "url": "https://moneybird.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Moneybird credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/moneybird/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Moneybird personal API token** (Settings → External applications and AI connections → New API token) and, if the token sees several administrations, the **administration id**. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `moneybird_list_administrations` | read | List administrations |
| `moneybird_list_contacts` | read | List contacts |
| `moneybird_get_contact` | read | Get a contact |
| `moneybird_create_contact` | **write** | Create a contact |
| `moneybird_list_sales_invoices` | read | List sales invoices |
| `moneybird_get_sales_invoice` | read | Get a sales invoice |
| `moneybird_list_estimates` | read | List estimates |
| `moneybird_get_estimate` | read | Get an estimate |
| `moneybird_list_financial_accounts` | read | List financial accounts |
| `moneybird_list_financial_mutations` | read | List bank transactions |
| `moneybird_list_purchase_invoices` | read | List purchase invoices |
| `moneybird_list_products` | read | List products |
| `moneybird_list_time_entries` | read | List time entries |
| `moneybird_list_projects` | read | List projects |
| `moneybird_list_ledger_accounts` | read | List ledger accounts |
| `moneybird_list_tax_rates` | read | List tax rates |
| `moneybird_usage_status` | meta | Usage status (free-tier meter) |
| `moneybird_request_feature` | meta | Request a missing feature |
| `moneybird_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `moneybird_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/moneybird/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `moneybird_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `moneybird_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `moneybird_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
