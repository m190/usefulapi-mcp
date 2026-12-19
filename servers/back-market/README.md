# Back Market MCP by usefulapi

Use your [Back Market](https://www.backmarket.com) account from Claude, Cursor, or any MCP client. Validated seller accounts can read seller orders, listings and product categories, and summarize order sales. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://back-market.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://back-market.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http back-market https://back-market.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=back-market&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fback-market.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "back-market": {
      "url": "https://back-market.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Back Market credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/back-market/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Back Market seller API token** (create an integration in Back Market Seller Portal and copy its token) and **Back Market marketplace locale** (choose the locale for your seller account). The server validates them and stores them per user. No keys go in config files. A validated seller account is required.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `backmarket_list_orders` | read | List seller orders |
| `backmarket_get_order` | read | Get seller order |
| `backmarket_list_listings` | read | List seller listings |
| `backmarket_get_listing` | read | Get seller listing |
| `backmarket_list_categories` | read | List product categories |
| `backmarket_orders_report` | read | Summarize seller orders |
| `backmarket_usage_status` | meta | Usage status (free-tier meter) |
| `backmarket_request_feature` | meta | Request a missing feature |
| `backmarket_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `backmarket_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/back-market/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `backmarket_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `backmarket_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `backmarket_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
