# Invoicetronic MCP by usefulapi

Use your [Invoicetronic](https://invoicetronic.com) account from Claude, Cursor, or any MCP client. Read companies, sent and received e-invoices, SDI status updates, API logs and webhooks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://invoicetronic.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://invoicetronic.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http invoicetronic https://invoicetronic.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=invoicetronic&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Finvoicetronic.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "invoicetronic": {
      "url": "https://invoicetronic.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Invoicetronic credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/invoicetronic/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Invoicetronic API key** (Dashboard → **API keys**; a test key `ik_test_…` uses the sandbox). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `invoicetronic_account_status` | read | Account status |
| `invoicetronic_list_companies` | read | List companies |
| `invoicetronic_get_company` | read | Get company |
| `invoicetronic_find_company_by_vat` | read | Find company by VAT |
| `invoicetronic_list_sent_invoices` | read | List sent invoices |
| `invoicetronic_get_sent_invoice` | read | Get sent invoice |
| `invoicetronic_get_sent_invoice_by_identifier` | read | Get sent invoice by identifier |
| `invoicetronic_get_sent_invoice_payload` | read | Get sent invoice payload |
| `invoicetronic_list_received_invoices` | read | List received invoices |
| `invoicetronic_get_received_invoice` | read | Get received invoice |
| `invoicetronic_get_received_invoice_payload` | read | Get received invoice payload |
| `invoicetronic_list_sdi_updates` | read | List SDI updates |
| `invoicetronic_get_sdi_update` | read | Get SDI update |
| `invoicetronic_list_events` | read | List API events |
| `invoicetronic_list_webhooks` | read | List webhooks |
| `invoicetronic_get_webhook` | read | Get webhook |
| `invoicetronic_list_webhook_history` | read | List webhook deliveries |
| `invoicetronic_usage_status` | meta | Usage status (free-tier meter) |
| `invoicetronic_request_feature` | meta | Request a missing feature |
| `invoicetronic_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `invoicetronic_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/invoicetronic/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `invoicetronic_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `invoicetronic_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `invoicetronic_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
