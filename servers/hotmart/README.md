# Hotmart MCP by usefulapi

Use your [Hotmart](https://hotmart.com) producer account from Claude, Cursor, or any MCP client. Read sales, commissions, price details, offers and plans, and cancel a buyer's subscription. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://hotmart.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hotmart.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hotmart https://hotmart.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hotmart&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhotmart.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hotmart": {
      "url": "https://hotmart.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Hotmart credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hotmart/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Hotmart Basic token** (Tools → Developer Credentials in Hotmart) and its **Environment**: production or sandbox, the one the credential was created for. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hotmart_list_sales` | read | List sales |
| `hotmart_get_sales_summary` | read | Get sales summary |
| `hotmart_list_sales_participants` | read | List sales participants |
| `hotmart_list_sales_commissions` | read | List sales commissions |
| `hotmart_get_sales_price_details` | read | Get sales price details |
| `hotmart_list_product_offers` | read | List product offers |
| `hotmart_list_product_plans` | read | List product plans |
| `hotmart_cancel_buyer_subscription` | **write** | Cancel subscription |
| `hotmart_usage_status` | meta | Usage status (free-tier meter) |
| `hotmart_request_feature` | meta | Request a missing feature |
| `hotmart_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hotmart_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hotmart/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hotmart_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hotmart_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hotmart_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
