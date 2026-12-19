# Zettle MCP by usefulapi

Use your [Zettle](https://www.zettle.com) account from Claude, Cursor, or any MCP client. Read sales, refunds, products, stock, balance and payouts, and create products. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://zettle.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://zettle.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http zettle https://zettle.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=zettle&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fzettle.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "zettle": {
      "url": "https://zettle.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Zettle account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/zettle/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to Zettle and approve access. Only the Zettle account owner can approve it. You can disconnect it any time in Zettle. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `zettle_get_account` | read | Get account |
| `zettle_list_purchases` | read | List purchases |
| `zettle_get_purchase` | read | Get purchase |
| `zettle_list_products` | read | List products |
| `zettle_get_product` | read | Get product |
| `zettle_list_categories` | read | List categories |
| `zettle_get_library` | read | Get product library with discounts |
| `zettle_create_product` | **write** | Create product |
| `zettle_list_inventories` | read | List inventories (stock locations) |
| `zettle_get_stock` | read | Get stock balances |
| `zettle_get_stock_for_products` | read | Get stock for products |
| `zettle_get_account_balance` | read | Get account balance |
| `zettle_list_account_transactions` | read | List account transactions |
| `zettle_get_payout_info` | read | Get payout info |
| `zettle_usage_status` | meta | Usage status (free-tier meter) |
| `zettle_request_feature` | meta | Request a missing feature |
| `zettle_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `zettle_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/zettle/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `zettle_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `zettle_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `zettle_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
