# iDoklad MCP by usefulapi

Use your [iDoklad](https://www.idoklad.cz) account from Claude, Cursor, or any MCP client. Read invoices, contacts, payments and statistics, and create contacts and invoices, mark invoices as paid, or e-mail invoices. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://idoklad.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://idoklad.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http idoklad https://idoklad.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=idoklad&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fidoklad.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "idoklad": {
      "url": "https://idoklad.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your iDoklad credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/idoklad/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your iDoklad **Client Id** and **Client Secret** (in iDoklad: **Settings → Application (API)**; generate the pair and press **Save**; leave the optional **Application ID** empty). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `idoklad_get_agenda` | read | Get the company (agenda) |
| `idoklad_list_contacts` | read | List contacts |
| `idoklad_get_contact` | read | Get a contact |
| `idoklad_create_contact` | **write** | Create a contact |
| `idoklad_list_issued_invoices` | read | List issued invoices |
| `idoklad_get_issued_invoice` | read | Get an issued invoice |
| `idoklad_create_issued_invoice` | **write** | Create an issued invoice |
| `idoklad_mark_issued_invoice_paid` | **write** | Mark an issued invoice as paid |
| `idoklad_send_issued_invoice` | **write** | E-mail an issued invoice |
| `idoklad_list_received_invoices` | read | List received invoices |
| `idoklad_get_received_invoice` | read | Get a received invoice |
| `idoklad_mark_received_invoice_paid` | **write** | Mark a received invoice as paid |
| `idoklad_list_proforma_invoices` | read | List proforma (advance) invoices |
| `idoklad_list_credit_notes` | read | List credit notes |
| `idoklad_list_issued_payments` | read | List payments of issued invoices |
| `idoklad_list_received_payments` | read | List payments of received invoices |
| `idoklad_list_price_list_items` | read | List price list items |
| `idoklad_list_bank_accounts` | read | List bank accounts |
| `idoklad_list_numeric_sequences` | read | List numbering sequences |
| `idoklad_list_codebook` | read | List a codebook (lookup list) |
| `idoklad_get_statistics` | read | Get statistics |
| `idoklad_usage_status` | meta | Usage status (free-tier meter) |
| `idoklad_request_feature` | meta | Request a missing feature |
| `idoklad_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `idoklad_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/idoklad/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `idoklad_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `idoklad_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `idoklad_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
