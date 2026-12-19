# Upgates MCP by usefulapi

Use your [Upgates](https://upgates.com) account from Claude, Cursor, or any MCP client. The server only reads orders, products, prices, customers and warehouses of your e-shop. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://upgates.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://upgates.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http upgates https://upgates.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=upgates&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fupgates.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "upgates": {
      "url": "https://upgates.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Upgates credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/upgates/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **Shop** and **Server** (the two parts of your API URL, `https://<shop>.admin.<server>.upgates.com/api/v2`) and the **API user login** and **API user password** from Upgates admin under Doplňky → API. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `upgates_api_status` | read | API status and allowed endpoints |
| `upgates_list_orders` | read | List orders |
| `upgates_get_order` | read | Get an order |
| `upgates_list_order_statuses` | read | List order statuses |
| `upgates_list_products` | read | List products |
| `upgates_get_product` | read | Get a product |
| `upgates_list_product_prices` | read | List product prices |
| `upgates_list_customers` | read | List customers |
| `upgates_list_categories` | read | List categories |
| `upgates_list_stocks` | read | List warehouses |
| `upgates_get_stock` | read | Get a warehouse |
| `upgates_usage_status` | meta | Usage status (free-tier meter) |
| `upgates_request_feature` | meta | Request a missing feature |
| `upgates_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `upgates_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/upgates/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `upgates_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `upgates_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `upgates_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
