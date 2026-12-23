# Green Invoice MCP by usefulapi

Use your [Green Invoice](https://www.greeninvoice.co.il) account from Claude, Cursor, or any MCP client. Read documents, clients, items and income reports, create documents, and create or update clients and items. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://green-invoice.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://green-invoice.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http green-invoice https://green-invoice.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=green-invoice&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fgreen-invoice.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "green-invoice": {
      "url": "https://green-invoice.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Green Invoice credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/green-invoice/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **API key ID** and an **API key secret**, both from your Morning (Green Invoice) account. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `greeninvoice_search_documents` | read | Search documents |
| `greeninvoice_get_document` | read | Get document |
| `greeninvoice_get_document_download_links` | read | Get document download links |
| `greeninvoice_search_document_payments` | read | Search document payments |
| `greeninvoice_get_document_types` | read | Get document types |
| `greeninvoice_search_clients` | read | Search clients |
| `greeninvoice_get_client` | read | Get client |
| `greeninvoice_search_items` | read | Search items |
| `greeninvoice_get_item` | read | Get item |
| `greeninvoice_income_report` | read | Income report |
| `greeninvoice_create_client` | **write** | Create client |
| `greeninvoice_update_client` | **write** | Update client |
| `greeninvoice_create_item` | **write** | Create item |
| `greeninvoice_update_item` | **write** | Update item |
| `greeninvoice_create_document` | **write** | Create document |
| `greeninvoice_usage_status` | meta | Usage status (free-tier meter) |
| `greeninvoice_request_feature` | meta | Request a missing feature |
| `greeninvoice_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `greeninvoice_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/green-invoice/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `greeninvoice_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `greeninvoice_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `greeninvoice_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
