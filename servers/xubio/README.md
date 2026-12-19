# Xubio MCP by usefulapi

Use your [Xubio](https://xubio.com/ar/) account from Claude, Cursor, or any MCP client. It reads customers, vouchers, products, stock, suppliers, collections, the chart of accounts and manual journal entries of one company, and it cannot write. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://xubio.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://xubio.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http xubio https://xubio.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=xubio&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fxubio.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "xubio": {
      "url": "https://xubio.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Xubio credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/xubio/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Client ID** and **Secret ID** of an app client (in Xubio, create it under **Configuración → Integraciones → API de Xubio → Nueva App Cliente**). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `xubio_get_company` | read | Get company details |
| `xubio_list_customers` | read | List customers |
| `xubio_get_customer` | read | Get a customer |
| `xubio_list_sales_invoices` | read | List sales invoices |
| `xubio_get_sales_invoice` | read | Get a sales invoice |
| `xubio_list_purchase_invoices` | read | List purchase invoices |
| `xubio_get_purchase_invoice` | read | Get a purchase invoice |
| `xubio_get_invoice_pdf_url` | read | Get a voucher PDF link |
| `xubio_list_products` | read | List products |
| `xubio_list_stock` | read | List product stock |
| `xubio_get_product_stock` | read | Get stock for one product |
| `xubio_list_deposits` | read | List deposits |
| `xubio_list_delivery_notes` | read | List delivery notes |
| `xubio_list_suppliers` | read | List suppliers |
| `xubio_get_supplier` | read | Get a supplier |
| `xubio_list_collections` | read | List collections |
| `xubio_list_price_lists` | read | List price lists |
| `xubio_get_price_list` | read | Get a price list |
| `xubio_list_accounts` | read | List chart of accounts |
| `xubio_get_account` | read | Get an account |
| `xubio_list_journal_entries` | read | List manual journal entries |
| `xubio_get_journal_entry` | read | Get a manual journal entry |
| `xubio_list_vat_rates` | read | List VAT rates |
| `xubio_list_currencies` | read | List currencies |
| `xubio_list_sales_points` | read | List sales points |
| `xubio_list_sellers` | read | List sellers |
| `xubio_usage_status` | meta | Usage status (free-tier meter) |
| `xubio_request_feature` | meta | Request a missing feature |
| `xubio_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `xubio_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/xubio/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `xubio_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `xubio_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `xubio_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
