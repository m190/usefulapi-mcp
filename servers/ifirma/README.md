# iFirma MCP by usefulapi

Use your [iFirma](https://www.ifirma.pl) account from Claude, Cursor, or any MCP client. Read invoices, contractors and API limits, and issue invoices, record payments, e-mail invoices or send them to KSeF. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://ifirma.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://ifirma.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http ifirma https://ifirma.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=ifirma&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fifirma.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "ifirma": {
      "url": "https://ifirma.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your iFirma credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/ifirma/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **iFirma login**, the **faktura** API key and, optionally, the **abonent** API key (ifirma.pl → Narzędzia → API; activate the API first, and the account needs super-account rights). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `ifirma_get_api_limit` | read | Get API limit |
| `ifirma_get_accounting_month` | read | Get accounting month |
| `ifirma_list_invoices` | read | List invoices |
| `ifirma_get_invoice` | read | Get invoice |
| `ifirma_search_contacts` | read | Search contractors |
| `ifirma_get_contact` | read | Get contractor |
| `ifirma_create_contact` | **write** | Create contractor |
| `ifirma_update_contact` | **write** | Update contractor |
| `ifirma_create_domestic_invoice` | **write** | Issue domestic invoice |
| `ifirma_create_proforma` | **write** | Issue pro forma invoice |
| `ifirma_record_payment` | **write** | Record invoice payment |
| `ifirma_send_invoice_email` | **write** | E-mail invoice to contractor |
| `ifirma_send_invoice_to_ksef` | **write** | Send invoice to KSeF |
| `ifirma_usage_status` | meta | Usage status (free-tier meter) |
| `ifirma_request_feature` | meta | Request a missing feature |
| `ifirma_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `ifirma_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/ifirma/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `ifirma_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `ifirma_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `ifirma_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
