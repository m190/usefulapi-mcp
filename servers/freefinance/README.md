# FreeFinance MCP by usefulapi

Use your [FreeFinance](https://www.freefinance.at) account from Claude, Cursor, or any MCP client. Read customers, invoices, bank statements and tax rates, and create customers and draft invoices. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://freefinance.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://freefinance.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http freefinance https://freefinance.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=freefinance&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffreefinance.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "freefinance": {
      "url": "https://freefinance.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your FreeFinance credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/freefinance/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **API client ID** and **API client secret** of a technical user that you create in FreeFinance under My profile → User & Permission → Connected devices → Create technical user. If that user reaches more than one client, also give the **bookkeeping client ID**. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `freefinance_list_clients` | read | List bookkeeping clients |
| `freefinance_list_customers` | read | List customers |
| `freefinance_get_customer` | read | Get customer |
| `freefinance_create_customer` | **write** | Create customer |
| `freefinance_list_suppliers` | read | List suppliers |
| `freefinance_list_invoices` | read | List outgoing invoices |
| `freefinance_get_invoice` | read | Get outgoing invoice |
| `freefinance_create_invoice` | **write** | Create draft invoice |
| `freefinance_list_incoming_invoices` | read | List incoming invoices |
| `freefinance_get_incoming_invoice` | read | Get incoming invoice |
| `freefinance_list_items` | read | List items |
| `freefinance_list_accounts` | read | List bookkeeping accounts |
| `freefinance_list_payment_accounts` | read | List payment accounts |
| `freefinance_list_tax_rates` | read | List tax rates |
| `freefinance_list_bank_statements` | read | List bank statements |
| `freefinance_list_bank_statement_lines` | read | List bank statement lines |
| `freefinance_usage_status` | meta | Usage status (free-tier meter) |
| `freefinance_request_feature` | meta | Request a missing feature |
| `freefinance_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `freefinance_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/freefinance/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `freefinance_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `freefinance_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `freefinance_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
