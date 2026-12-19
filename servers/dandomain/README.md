# DanDomain MCP by usefulapi

Use your [DanDomain](https://dandomain.dk) account from Claude, Cursor, or any MCP client. Read products, orders, customers and shop settings, and set the state of an order. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://dandomain.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://dandomain.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http dandomain https://dandomain.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=dandomain&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdandomain.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "dandomain": {
      "url": "https://dandomain.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your DanDomain credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/dandomain/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **shop address** (for example shop.example.dk, https only) and the **API key** from shop admin under **Settings → API access**. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `dandomain_list_sites` | read | List sites |
| `dandomain_get_company_info` | read | Get company info |
| `dandomain_list_payment_methods` | read | List payment methods |
| `dandomain_list_shipping_methods` | read | List shipping methods |
| `dandomain_list_order_states` | read | List order states |
| `dandomain_get_product` | read | Get product |
| `dandomain_find_product_numbers` | read | Find product numbers by keyword |
| `dandomain_get_products_by_barcode` | read | Get products by barcode |
| `dandomain_list_product_categories` | read | List product categories |
| `dandomain_get_product_category` | read | Get product category |
| `dandomain_list_products_in_category` | read | List products in category |
| `dandomain_list_products_modified_on` | read | List products modified on a day |
| `dandomain_get_order` | read | Get order |
| `dandomain_list_orders_by_customer` | read | List orders by customer |
| `dandomain_list_orders_created_between` | read | List orders created between dates |
| `dandomain_set_order_state` | **write** | Set order state |
| `dandomain_get_customer` | read | Get customer |
| `dandomain_list_customer_groups` | read | List customer groups |
| `dandomain_usage_status` | meta | Usage status (free-tier meter) |
| `dandomain_request_feature` | meta | Request a missing feature |
| `dandomain_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `dandomain_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/dandomain/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `dandomain_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `dandomain_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `dandomain_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
