# Haravan MCP by usefulapi

Use your [Haravan](https://www.haravan.com) account from Claude, Cursor, or any MCP client. Read orders, products, customers, stock and collections, and adjust stock levels. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://haravan.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://haravan.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http haravan https://haravan.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=haravan&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fharavan.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "haravan": {
      "url": "https://haravan.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Haravan credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/haravan/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Haravan private app access token** (Haravan admin → Settings → Apps → private apps; only the store owner can create one). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `haravan_get_shop` | read | Get shop |
| `haravan_list_orders` | read | List orders |
| `haravan_get_order` | read | Get order |
| `haravan_count_orders` | read | Count orders |
| `haravan_list_products` | read | List products |
| `haravan_get_product` | read | Get product |
| `haravan_count_products` | read | Count products |
| `haravan_list_customers` | read | List customers |
| `haravan_search_customers` | read | Search customers |
| `haravan_get_customer` | read | Get customer |
| `haravan_count_customers` | read | Count customers |
| `haravan_list_locations` | read | List locations |
| `haravan_get_location` | read | Get location |
| `haravan_list_inventory_balances` | read | List inventory balances |
| `haravan_list_inventory_adjustments` | read | List inventory adjustments |
| `haravan_adjust_inventory` | **write** | Adjust or set inventory |
| `haravan_list_custom_collections` | read | List custom collections |
| `haravan_list_smart_collections` | read | List smart collections |
| `haravan_list_collects` | read | List collects |
| `haravan_usage_status` | meta | Usage status (free-tier meter) |
| `haravan_request_feature` | meta | Request a missing feature |
| `haravan_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `haravan_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/haravan/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `haravan_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `haravan_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `haravan_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
