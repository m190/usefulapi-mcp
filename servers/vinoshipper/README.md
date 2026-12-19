# Vinoshipper MCP by usefulapi

Use your [Vinoshipper](https://vinoshipper.com) account from Claude, Cursor, or any MCP client. Read orders, receipts, the product feed, inventory, customers, club memberships and payouts, and add customer notes or set stock counts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://vinoshipper.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://vinoshipper.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http vinoshipper https://vinoshipper.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=vinoshipper&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fvinoshipper.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "vinoshipper": {
      "url": "https://vinoshipper.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Vinoshipper credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/vinoshipper/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Vinoshipper API key** and **API secret** (Account → Integrations → API Keys → Create New Key; the account needs ACH enrollment first, and the secret is shown once). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `vinoshipper_get_producer` | read | Get producer account |
| `vinoshipper_list_shippers` | read | List shippers |
| `vinoshipper_list_products` | read | List products |
| `vinoshipper_get_product` | read | Get product |
| `vinoshipper_get_product_inventory` | read | Get product inventory |
| `vinoshipper_search_orders` | read | Search orders |
| `vinoshipper_get_order` | read | Get order |
| `vinoshipper_get_order_receipt` | read | Get order receipt |
| `vinoshipper_list_customers` | read | List customers |
| `vinoshipper_get_customer` | read | Get customer |
| `vinoshipper_list_customer_addresses` | read | List customer addresses |
| `vinoshipper_list_customer_notes` | read | List customer notes |
| `vinoshipper_get_customer_stored_credit` | read | Get customer stored credit |
| `vinoshipper_list_customer_tags` | read | List customer tags |
| `vinoshipper_list_club_memberships` | read | List club membership history |
| `vinoshipper_list_payments` | read | List payments (payouts) |
| `vinoshipper_get_payment` | read | Get payment statement |
| `vinoshipper_add_customer_note` | **write** | Add customer note |
| `vinoshipper_update_product_inventory` | **write** | Update product inventory |
| `vinoshipper_usage_status` | meta | Usage status (free-tier meter) |
| `vinoshipper_request_feature` | meta | Request a missing feature |
| `vinoshipper_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `vinoshipper_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/vinoshipper/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `vinoshipper_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `vinoshipper_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `vinoshipper_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
