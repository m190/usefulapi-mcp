# Omie MCP by usefulapi

Use your [Omie](https://www.omie.com.br) account from Claude, Cursor, or any MCP client. Read-only access to customers, products, sales orders, service orders, stock, receivables, payables and the financial summary of one company. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://omie.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://omie.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http omie https://omie.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=omie&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fomie.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "omie": {
      "url": "https://omie.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Omie credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/omie/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **App Key** and **App Secret** of an Omie app (Meus aplicativos in Omie, which needs an administrator). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `omie_list_companies` | read | List companies |
| `omie_list_customers` | read | List customers |
| `omie_get_customer` | read | Get a customer |
| `omie_list_products` | read | List products |
| `omie_get_product` | read | Get a product |
| `omie_list_sales_orders` | read | List sales orders |
| `omie_get_sales_order` | read | Get a sales order |
| `omie_list_service_orders` | read | List service orders |
| `omie_get_service_order` | read | Get a service order |
| `omie_get_stock_position` | read | Get stock position |
| `omie_search_financial_titles` | read | Search receivables and payables |
| `omie_get_financial_summary` | read | Get financial summary |
| `omie_usage_status` | meta | Usage status (free-tier meter) |
| `omie_request_feature` | meta | Request a missing feature |
| `omie_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `omie_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/omie/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `omie_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `omie_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `omie_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
