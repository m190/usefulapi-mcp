# Gomag MCP by usefulapi

Use your [Gomag](https://gomag.ro) account from Claude, Cursor, or any MCP client. Read products, orders, customers, AWBs, offers, reviews and loyalty points, with no changes to the shop. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://gomag.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://gomag.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http gomag https://gomag.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=gomag&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fgomag.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "gomag": {
      "url": "https://gomag.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Gomag credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/gomag/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Gomag API key** and your **Gomag shop name** (from your Gomag store admin, under API access). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `gomag_list_products` | read | List products |
| `gomag_list_categories` | read | List categories |
| `gomag_list_brands` | read | List brands |
| `gomag_list_orders` | read | List orders |
| `gomag_list_order_statuses` | read | List order statuses |
| `gomag_list_awbs` | read | List AWBs |
| `gomag_list_awb_carriers` | read | List courier carriers |
| `gomag_list_customers` | read | List customers |
| `gomag_list_customer_ordered_products` | read | List products a customer ordered |
| `gomag_list_wishlist` | read | List a customer's wishlist |
| `gomag_list_offers` | read | List offers |
| `gomag_list_offer_items` | read | List items of an offer |
| `gomag_list_fidelity_points` | read | List loyalty points |
| `gomag_list_expiring_fidelity_points` | read | List expiring loyalty points |
| `gomag_list_reviews` | read | List product reviews |
| `gomag_list_payment_methods` | read | List payment methods |
| `gomag_list_currencies` | read | List currencies |
| `gomag_usage_status` | meta | Usage status (free-tier meter) |
| `gomag_request_feature` | meta | Request a missing feature |
| `gomag_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `gomag_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/gomag/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `gomag_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `gomag_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `gomag_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
