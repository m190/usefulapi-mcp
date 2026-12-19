# FacturaDirecta MCP by usefulapi

Use your [FacturaDirecta](https://www.facturadirecta.com) account from Claude, Cursor, or any MCP client. Read invoices, bills, contacts, bank statements and reports, and create contacts and draft invoices. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://facturadirecta.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://facturadirecta.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http facturadirecta https://facturadirecta.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=facturadirecta&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffacturadirecta.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "facturadirecta": {
      "url": "https://facturadirecta.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your FacturaDirecta credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/facturadirecta/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Company ID** and your **API key** (Settings → Integrations → API in FacturaDirecta; create the key with only the scopes you need). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `facturadirecta_api_key_info` | read | Show the API key scopes |
| `facturadirecta_get_company` | read | Get company settings |
| `facturadirecta_list_series` | read | List numbering series |
| `facturadirecta_list_sales_taxes` | read | List sales taxes |
| `facturadirecta_list_contacts` | read | List contacts |
| `facturadirecta_get_contact` | read | Get a contact |
| `facturadirecta_list_products` | read | List products |
| `facturadirecta_get_product` | read | Get a product |
| `facturadirecta_list_invoices` | read | List sales invoices |
| `facturadirecta_get_invoice` | read | Get a sales invoice |
| `facturadirecta_list_estimates` | read | List estimates |
| `facturadirecta_get_estimate` | read | Get an estimate |
| `facturadirecta_list_bills` | read | List purchase invoices |
| `facturadirecta_get_bill` | read | Get a purchase invoice |
| `facturadirecta_list_banks` | read | List bank accounts |
| `facturadirecta_list_bank_statements` | read | List bank statement lines |
| `facturadirecta_list_payment_methods` | read | List payment methods |
| `facturadirecta_profit_and_loss` | read | Profit and loss report |
| `facturadirecta_balance_sheet` | read | Balance sheet report |
| `facturadirecta_list_tax_declarations` | read | List tax declarations |
| `facturadirecta_get_tax_declaration` | read | Get a tax declaration |
| `facturadirecta_search` | read | Search documents |
| `facturadirecta_create_contact` | **write** | Create a contact |
| `facturadirecta_create_draft_invoice` | **write** | Create a draft sales invoice |
| `facturadirecta_usage_status` | meta | Usage status (free-tier meter) |
| `facturadirecta_request_feature` | meta | Request a missing feature |
| `facturadirecta_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `facturadirecta_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/facturadirecta/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `facturadirecta_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `facturadirecta_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `facturadirecta_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
