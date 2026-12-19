# eFaktura SEF MCP by usefulapi

Use your [eFaktura SEF](https://efaktura.mfin.gov.rs) account from Claude, Cursor, or any MCP client. Find sales and purchase invoice IDs, review purchase summaries, and accept or reject received purchase invoices. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://efaktura-sef.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://efaktura-sef.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http efaktura-sef https://efaktura-sef.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=efaktura-sef&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fefaktura-sef.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "efaktura-sef": {
      "url": "https://efaktura-sef.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your eFaktura SEF credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/efaktura-sef/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **eFaktura authentication API key** (generate it in eFaktura under Podešavanja → API menadžment). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `efakturasef_get_version` | read | Get eFaktura version |
| `efakturasef_list_unit_measures` | read | List unit measures |
| `efakturasef_list_sales_invoice_ids` | read | Find sales invoice IDs |
| `efakturasef_get_sales_invoice` | read | Get sales invoice |
| `efakturasef_list_purchase_invoice_ids` | read | Find purchase invoice IDs |
| `efakturasef_list_purchase_invoice_overview` | read | List purchase invoice overview |
| `efakturasef_respond_to_purchase_invoice` | **write** | Accept or reject purchase invoice |
| `efakturasef_usage_status` | meta | Usage status (free-tier meter) |
| `efakturasef_request_feature` | meta | Request a missing feature |
| `efakturasef_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `efakturasef_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/efaktura-sef/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `efakturasef_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `efakturasef_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `efakturasef_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
