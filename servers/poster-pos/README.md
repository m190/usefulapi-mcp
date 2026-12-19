# Poster POS MCP by usefulapi

Use your [Poster POS](https://joinposter.com) account from Claude, Cursor, or any MCP client. Read account settings, menu products, transactions, and product sales reports. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://poster-pos.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://poster-pos.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http poster-pos https://poster-pos.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=poster-pos&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fposter-pos.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "poster-pos": {
      "url": "https://poster-pos.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Poster POS credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/poster-pos/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Poster Personal Integration token**, from Poster → Access → Integrations → Personal integration. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `posterpos_get_account_settings` | read | Get account settings |
| `posterpos_list_products` | read | List products and dishes |
| `posterpos_list_transactions` | read | List transactions |
| `posterpos_get_product_sales` | read | Get product sales report |
| `posterpos_usage_status` | meta | Usage status (free-tier meter) |
| `posterpos_request_feature` | meta | Request a missing feature |
| `posterpos_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `posterpos_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/poster-pos/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `posterpos_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `posterpos_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `posterpos_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
