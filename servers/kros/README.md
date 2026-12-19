# KROS Fakturácia MCP by usefulapi

Use your [KROS Fakturácia](https://www.kros.sk) account from Claude, Cursor, or any MCP client. Read invoices, payments, expenses and the receivables aging report, and create or send invoices. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://kros.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://kros.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http kros https://kros.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=kros&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fkros.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "kros": {
      "url": "https://kros.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your KROS Fakturácia credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/kros/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **KROS API token** (in KROS Fakturácia or KROS Sklad: **Settings → API prepojenia**; KROS shows the token only once). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `kros_check_connection` | read | Check the KROS connection |
| `kros_list_invoices` | read | List invoices |
| `kros_get_invoice` | read | Get an invoice |
| `kros_list_proforma_invoices` | read | List proforma invoices |
| `kros_get_proforma_invoice` | read | Get a proforma invoice |
| `kros_list_expenses` | read | List expenses |
| `kros_get_expense` | read | Get an expense |
| `kros_list_payments` | read | List bank payments |
| `kros_list_bank_accounts` | read | List bank and cash accounts |
| `kros_list_catalog_items` | read | List catalogue items |
| `kros_list_warehouses` | read | List warehouses |
| `kros_list_numbering_sequences` | read | List numbering sequences |
| `kros_create_invoice` | **write** | Create an invoice |
| `kros_send_invoice` | **write** | Send an invoice to a customer |
| `kros_invoice_aging_report` | read | Receivables aging report |
| `kros_usage_status` | meta | Usage status (free-tier meter) |
| `kros_request_feature` | meta | Request a missing feature |
| `kros_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `kros_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/kros/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `kros_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `kros_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `kros_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
