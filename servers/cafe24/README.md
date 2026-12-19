# Cafe24 MCP by usefulapi

Use your [Cafe24](https://www.cafe24.com) account from Claude, Cursor, or any MCP client. Read your mall's products, variants, stock, one order and one customer. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://cafe24.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://cafe24.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http cafe24 https://cafe24.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=cafe24&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcafe24.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "cafe24": {
      "url": "https://cafe24.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you enter your own Cafe24 app's client ID and secret, then sign in with your Cafe24 account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/cafe24/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Cafe24 mall ID** (the part before .cafe24api.com) and the **client ID** and **client secret** of an app you create in the Cafe24 developer center, with the redirect URI https://cafe24.usefulapi.io/callback and the scopes **mall.read_product**, **mall.read_order** and **mall.read_customer**. Then you sign in to Cafe24 and approve access. The server validates the connection and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `cafe24_list_products` | read | List products |
| `cafe24_count_products` | read | Count products |
| `cafe24_get_product` | read | Get product |
| `cafe24_list_product_variants` | read | List product variants |
| `cafe24_get_variant_inventory` | read | Get variant inventory |
| `cafe24_get_order` | read | Get order |
| `cafe24_find_customer` | read | Find customer |
| `cafe24_usage_status` | meta | Usage status (free-tier meter) |
| `cafe24_request_feature` | meta | Request a missing feature |
| `cafe24_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `cafe24_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/cafe24/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `cafe24_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `cafe24_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `cafe24_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
