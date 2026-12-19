# Wafeq MCP by usefulapi

Use your [Wafeq](https://www.wafeq.com) account from Claude, Cursor, or any MCP client. Read invoices, bills, contacts and ledger lines, and create draft invoices and contacts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://wafeq.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://wafeq.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http wafeq https://wafeq.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=wafeq&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwafeq.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "wafeq": {
      "url": "https://wafeq.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Wafeq credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/wafeq/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Wafeq API key** (Settings → API Keys; one key connects one organization). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `wafeq_list_invoices` | read | List invoices |
| `wafeq_get_invoice` | read | Get an invoice |
| `wafeq_list_invoice_line_items` | read | List invoice line items |
| `wafeq_list_contacts` | read | List contacts |
| `wafeq_get_contact` | read | Get a contact |
| `wafeq_list_bills` | read | List bills |
| `wafeq_get_bill` | read | Get a bill |
| `wafeq_list_payments` | read | List payments |
| `wafeq_list_items` | read | List items |
| `wafeq_list_accounts` | read | List accounts |
| `wafeq_list_tax_rates` | read | List tax rates |
| `wafeq_get_organization_profile` | read | Get the organization profile |
| `wafeq_list_journal_line_items` | read | List journal lines |
| `wafeq_create_contact` | **write** | Create a contact |
| `wafeq_create_invoice` | **write** | Create a draft invoice |
| `wafeq_usage_status` | meta | Usage status (free-tier meter) |
| `wafeq_request_feature` | meta | Request a missing feature |
| `wafeq_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `wafeq_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/wafeq/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `wafeq_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `wafeq_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `wafeq_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
