# WiziShop MCP by usefulapi

Use your [WiziShop](https://www.wizishop.fr) account from Claude, Cursor, or any MCP client. It reads products, orders, customers and categories, and changes nothing in your shop. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://wizishop.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://wizishop.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http wizishop https://wizishop.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=wizishop&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwizishop.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "wizishop": {
      "url": "https://wizishop.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your WiziShop credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/wizishop/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your WiziShop **username or email** and **password** of an administrator user. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `wizishop_list_shops` | read | List WiziShop shops |
| `wizishop_get_shop` | read | Get WiziShop shop |
| `wizishop_list_products` | read | List WiziShop products |
| `wizishop_get_product` | read | Get WiziShop product |
| `wizishop_list_orders` | read | List WiziShop orders |
| `wizishop_get_order` | read | Get WiziShop order |
| `wizishop_list_customers` | read | List WiziShop customers |
| `wizishop_list_categories` | read | List WiziShop categories |
| `wizishop_usage_status` | meta | Usage status (free-tier meter) |
| `wizishop_request_feature` | meta | Request a missing feature |
| `wizishop_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `wizishop_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/wizishop/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `wizishop_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `wizishop_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `wizishop_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
