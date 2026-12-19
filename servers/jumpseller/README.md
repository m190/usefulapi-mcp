# Jumpseller MCP by usefulapi

Use your [Jumpseller](https://jumpseller.com) account from Claude, Cursor, or any MCP client. Read orders, products, customers and promotions, and change one product or add a note to an order history. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://jumpseller.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://jumpseller.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http jumpseller https://jumpseller.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=jumpseller&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fjumpseller.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "jumpseller": {
      "url": "https://jumpseller.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Jumpseller credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/jumpseller/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Store login key** and **Store auth token** (Admin Panel → Account → Preferences). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `jumpseller_get_store` | read | Get store information |
| `jumpseller_list_orders` | read | List orders |
| `jumpseller_search_orders` | read | Search orders |
| `jumpseller_get_order` | read | Get an order |
| `jumpseller_get_order_history` | read | Get order history |
| `jumpseller_list_customer_orders` | read | List a customer's orders |
| `jumpseller_list_products` | read | List products |
| `jumpseller_search_products` | read | Search products |
| `jumpseller_get_product` | read | Get a product |
| `jumpseller_list_categories` | read | List categories |
| `jumpseller_list_customers` | read | List customers |
| `jumpseller_search_customers` | read | Search customers |
| `jumpseller_get_customer` | read | Get a customer |
| `jumpseller_get_customer_by_email` | read | Get a customer by e-mail |
| `jumpseller_list_promotions` | read | List promotions |
| `jumpseller_list_fulfillments` | read | List fulfillments |
| `jumpseller_update_product` | **write** | Update a product's price or stock |
| `jumpseller_add_order_note` | **write** | Add a note to an order history |
| `jumpseller_usage_status` | meta | Usage status (free-tier meter) |
| `jumpseller_request_feature` | meta | Request a missing feature |
| `jumpseller_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `jumpseller_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/jumpseller/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `jumpseller_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `jumpseller_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `jumpseller_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
