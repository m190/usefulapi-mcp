# Dolibarr MCP by usefulapi

Use your [Dolibarr](https://www.dolibarr.org) account from Claude, Cursor, or any MCP client. Read third parties, invoices, orders, proposals and products, and create third parties and contacts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://dolibarr.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://dolibarr.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http dolibarr https://dolibarr.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=dolibarr&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdolibarr.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "dolibarr": {
      "url": "https://dolibarr.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Dolibarr credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/dolibarr/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Dolibarr address** (the public https address you log in at; a LAN-only address cannot be reached) and your **Dolibarr API key** (Key for API, on your user page after you enable the API REST module). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `dolibarr_get_current_user` | read | Get current user |
| `dolibarr_list_thirdparties` | read | List third parties |
| `dolibarr_get_thirdparty` | read | Get third party |
| `dolibarr_list_contacts` | read | List contacts |
| `dolibarr_get_contact` | read | Get contact |
| `dolibarr_list_products` | read | List products and services |
| `dolibarr_get_product` | read | Get product |
| `dolibarr_get_product_by_ref` | read | Get product by reference |
| `dolibarr_list_invoices` | read | List customer invoices |
| `dolibarr_get_invoice` | read | Get customer invoice |
| `dolibarr_get_invoice_by_ref` | read | Get customer invoice by reference |
| `dolibarr_list_invoice_payments` | read | List invoice payments |
| `dolibarr_list_orders` | read | List customer orders |
| `dolibarr_get_order` | read | Get customer order |
| `dolibarr_list_proposals` | read | List commercial proposals |
| `dolibarr_list_projects` | read | List projects |
| `dolibarr_get_project` | read | Get project |
| `dolibarr_list_agenda_events` | read | List agenda events |
| `dolibarr_create_thirdparty` | **write** | Create third party |
| `dolibarr_create_contact` | **write** | Create contact |
| `dolibarr_usage_status` | meta | Usage status (free-tier meter) |
| `dolibarr_request_feature` | meta | Request a missing feature |
| `dolibarr_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `dolibarr_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/dolibarr/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `dolibarr_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `dolibarr_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `dolibarr_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
