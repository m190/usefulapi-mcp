# Miva MCP by usefulapi

Use your [Miva](https://www.miva.com) account from Claude, Cursor, or any MCP client. Read products, orders, customers, coupons and subscriptions, and change the stock or price of one product at a time. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://miva.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://miva.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http miva https://miva.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=miva&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmiva.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "miva": {
      "url": "https://miva.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Miva credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/miva/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **JSON API address** (Miva Admin → Domain Settings → Site Configuration), your **store code** (Miva Admin), an **API access token** (Miva Admin → Users → API Tokens) and, if your token signs requests, its **signing key**. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `miva_list_products` | read | List products |
| `miva_list_orders` | read | List orders |
| `miva_get_order` | read | Get order |
| `miva_list_customers` | read | List customers |
| `miva_list_categories` | read | List categories |
| `miva_list_coupons` | read | List coupons |
| `miva_list_price_groups` | read | List price groups |
| `miva_list_subscriptions` | read | List subscriptions |
| `miva_adjust_inventory` | **write** | Adjust inventory |
| `miva_update_product_price` | **write** | Update product price |
| `miva_usage_status` | meta | Usage status (free-tier meter) |
| `miva_request_feature` | meta | Request a missing feature |
| `miva_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `miva_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/miva/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `miva_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `miva_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `miva_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
