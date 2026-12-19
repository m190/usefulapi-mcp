# BoxHero MCP by usefulapi

Use your [BoxHero](https://www.boxhero.io) account from Claude, Cursor, or any MCP client. Read items, stock, orders and suppliers, and record stock moves in BoxHero. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://boxhero.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://boxhero.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http boxhero https://boxhero.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=boxhero&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fboxhero.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "boxhero": {
      "url": "https://boxhero.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your BoxHero credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/boxhero/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **BoxHero API token**. Create it in BoxHero under **Settings → Integrations** (an admin task). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `boxhero_get_team` | read | Get team |
| `boxhero_list_members` | read | List team members |
| `boxhero_list_items` | read | List items |
| `boxhero_get_item` | read | Get item |
| `boxhero_get_item_by_sku` | read | Get item by SKU |
| `boxhero_list_item_attributes` | read | List item attributes |
| `boxhero_create_item` | **write** | Create item |
| `boxhero_update_item` | **write** | Update item |
| `boxhero_list_locations` | read | List locations |
| `boxhero_get_location` | read | Get location |
| `boxhero_create_location` | **write** | Create location |
| `boxhero_update_location` | **write** | Update location |
| `boxhero_list_partners` | read | List partners |
| `boxhero_get_partner` | read | Get partner |
| `boxhero_create_partner` | **write** | Create partner |
| `boxhero_update_partner` | **write** | Update partner |
| `boxhero_list_transactions` | read | List stock transactions |
| `boxhero_get_transaction` | read | Get stock transaction |
| `boxhero_record_stock_transaction` | **write** | Record stock transaction |
| `boxhero_update_stock_transaction` | **write** | Update stock transaction |
| `boxhero_list_purchase_orders` | read | List purchase orders |
| `boxhero_get_purchase_order` | read | Get purchase order |
| `boxhero_list_sales_orders` | read | List sales orders |
| `boxhero_get_sales_order` | read | Get sales order |
| `boxhero_usage_status` | meta | Usage status (free-tier meter) |
| `boxhero_request_feature` | meta | Request a missing feature |
| `boxhero_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `boxhero_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/boxhero/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `boxhero_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `boxhero_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `boxhero_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
