# Kiwify MCP by usefulapi

Use your [Kiwify](https://kiwify.com) account from Claude, Cursor, or any MCP client. Read your sales, products, installment plans, balances, payouts, affiliates and webhooks in your Kiwify store. The server is read-only. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://kiwify.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://kiwify.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http kiwify https://kiwify.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=kiwify&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fkiwify.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "kiwify": {
      "url": "https://kiwify.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Kiwify credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/kiwify/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **client ID**, **client secret** and **account id** (Apps → API → Criar API Key in the Kiwify dashboard). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `kiwify_get_account` | read | Get account details |
| `kiwify_list_products` | read | List products |
| `kiwify_get_product` | read | Get product |
| `kiwify_list_sales` | read | List sales |
| `kiwify_get_sale` | read | Get sale |
| `kiwify_get_sales_stats` | read | Get sales statistics |
| `kiwify_list_scheduled_installments` | read | List installment plans |
| `kiwify_get_scheduled_installment` | read | Get installment plan |
| `kiwify_list_balances` | read | List balances |
| `kiwify_get_balance` | read | Get balance |
| `kiwify_list_payouts` | read | List payouts |
| `kiwify_get_payout` | read | Get payout |
| `kiwify_list_affiliates` | read | List affiliates |
| `kiwify_get_affiliate` | read | Get affiliate |
| `kiwify_list_webhooks` | read | List webhooks |
| `kiwify_get_webhook` | read | Get webhook |
| `kiwify_usage_status` | meta | Usage status (free-tier meter) |
| `kiwify_request_feature` | meta | Request a missing feature |
| `kiwify_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `kiwify_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/kiwify/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `kiwify_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `kiwify_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `kiwify_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
