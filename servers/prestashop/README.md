# PrestaShop MCP by usefulapi

Use your [PrestaShop](https://www.prestashop.com) account from Claude, Cursor, or any MCP client. Read products, orders, customers, categories and stock, and get an order value report by day or month. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://prestashop.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://prestashop.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http prestashop https://prestashop.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=prestashop&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fprestashop.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "prestashop": {
      "url": "https://prestashop.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your PrestaShop credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/prestashop/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **HTTPS PrestaShop shop URL** (the HTTPS address of your shop, with any subfolder) and your **PrestaShop Webservice API key** (enable the Webservice, then create the key under Advanced Parameters → Webservice with GET access to products; the Webservice must return JSON). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `prestashop_list_products` | read | List products |
| `prestashop_get_product` | read | Get a product |
| `prestashop_list_orders` | read | List orders |
| `prestashop_get_order` | read | Get an order |
| `prestashop_list_customers` | read | List customers |
| `prestashop_list_categories` | read | List categories |
| `prestashop_list_stock` | read | List stock quantities |
| `prestashop_order_value_report` | read | Order value report |
| `prestashop_usage_status` | meta | Usage status (free-tier meter) |
| `prestashop_request_feature` | meta | Request a missing feature |
| `prestashop_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `prestashop_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/prestashop/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `prestashop_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `prestashop_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `prestashop_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
