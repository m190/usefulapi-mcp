# Moloni MCP by usefulapi

Use your [Moloni](https://www.moloni.pt) account from Claude, Cursor, or any MCP client. Read your companies, customers, products and invoices; the server cannot change them. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://moloni.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://moloni.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http moloni https://moloni.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=moloni&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmoloni.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "moloni": {
      "url": "https://moloni.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Moloni account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/moloni/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to Moloni and approve access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `moloni_list_companies` | read | List companies |
| `moloni_list_customers` | read | List customers |
| `moloni_get_customer` | read | Get a customer |
| `moloni_search_customers` | read | Search customers |
| `moloni_list_products` | read | List products |
| `moloni_get_product` | read | Get a product |
| `moloni_search_products` | read | Search products |
| `moloni_list_invoices` | read | List invoices |
| `moloni_get_invoice` | read | Get an invoice |
| `moloni_usage_status` | meta | Usage status (free-tier meter) |
| `moloni_request_feature` | meta | Request a missing feature |
| `moloni_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `moloni_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/moloni/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `moloni_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `moloni_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `moloni_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
