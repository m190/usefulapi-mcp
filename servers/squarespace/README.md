# Squarespace MCP by usefulapi

Use your [Squarespace](https://www.squarespace.com) account from Claude, Cursor, or any MCP client. Read orders, products, inventory, transactions, store pages, contacts and discounts, and add shipments or adjust stock. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://squarespace.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://squarespace.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http squarespace https://squarespace.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=squarespace&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsquarespace.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "squarespace": {
      "url": "https://squarespace.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Squarespace credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/squarespace/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Squarespace Commerce API key** (Settings → Advanced → Developer API Keys; creating one needs the Commerce Advanced plan). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `squarespace_get_site_info` | read | Get site info |
| `squarespace_list_orders` | read | List orders |
| `squarespace_get_order` | read | Get an order |
| `squarespace_list_products` | read | List products |
| `squarespace_get_products` | read | Get products |
| `squarespace_list_inventory` | read | List inventory |
| `squarespace_get_inventory` | read | Get inventory for variants |
| `squarespace_adjust_inventory` | **write** | Adjust inventory |
| `squarespace_list_transactions` | read | List transactions |
| `squarespace_get_transactions` | read | Get transactions |
| `squarespace_fulfill_order` | **write** | Add shipment to an order |
| `squarespace_list_store_pages` | read | List store pages |
| `squarespace_list_contacts` | read | List contacts |
| `squarespace_list_discounts` | read | List discounts |
| `squarespace_usage_status` | meta | Usage status (free-tier meter) |
| `squarespace_request_feature` | meta | Request a missing feature |
| `squarespace_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `squarespace_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/squarespace/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `squarespace_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `squarespace_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `squarespace_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
