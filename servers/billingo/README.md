# Billingo MCP by usefulapi

Use your [Billingo](https://www.billingo.hu) account from Claude, Cursor, or any MCP client. Read invoices, payment history, customer and supplier records, products and document blocks, and create or update customer, supplier and product records. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://billingo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://billingo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http billingo https://billingo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=billingo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbillingo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "billingo": {
      "url": "https://billingo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Billingo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/billingo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Billingo API key** (app.billingo.hu/api-key). Your account needs an active Billingo subscription with API access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `billingo_get_organization` | read | Get organization |
| `billingo_list_bank_accounts` | read | List bank accounts |
| `billingo_list_document_blocks` | read | List document blocks |
| `billingo_get_currency_rate` | read | Get currency rate |
| `billingo_convert_legacy_id` | read | Convert legacy id |
| `billingo_list_partners` | read | List partners |
| `billingo_get_partner` | read | Get a partner |
| `billingo_list_products` | read | List products |
| `billingo_get_product` | read | Get a product |
| `billingo_list_documents` | read | List documents |
| `billingo_get_document` | read | Get a document |
| `billingo_get_document_public_url` | read | Get document public link |
| `billingo_get_document_payments` | read | Get document payments |
| `billingo_get_document_online_szamla_status` | read | Get NAV Online Számla status |
| `billingo_create_partner` | **write** | Create a partner |
| `billingo_update_partner` | **write** | Update a partner |
| `billingo_create_product` | **write** | Create a product |
| `billingo_update_product` | **write** | Update a product |
| `billingo_usage_status` | meta | Usage status (free-tier meter) |
| `billingo_request_feature` | meta | Request a missing feature |
| `billingo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `billingo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/billingo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `billingo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `billingo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `billingo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
