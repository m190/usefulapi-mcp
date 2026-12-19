# Erply MCP by usefulapi

Use your [Erply](https://erply.com) account from Claude, Cursor, or any MCP client. Read stock, products, customers, sales documents and payments, and save customers, products and order or offer drafts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://erply.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://erply.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http erply https://erply.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=erply&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ferply.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "erply": {
      "url": "https://erply.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Erply credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/erply/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Erply customer code** (the number in `https://<code>.erply.com`), and the **Erply user name** and **Erply password** of an API user in your account. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `erply_get_company_info` | read | Get company info |
| `erply_list_warehouses` | read | List warehouses (stores) |
| `erply_list_employees` | read | List employees |
| `erply_list_points_of_sale` | read | List points of sale (registers) |
| `erply_list_vat_rates` | read | List VAT rates |
| `erply_list_payment_types` | read | List payment types |
| `erply_list_customers` | read | List customers |
| `erply_list_customer_groups` | read | List customer groups |
| `erply_list_products` | read | List products |
| `erply_list_product_groups` | read | List product groups |
| `erply_get_product_stock` | read | Get product stock |
| `erply_list_sales_documents` | read | List sales documents |
| `erply_list_payments` | read | List payments |
| `erply_list_purchase_documents` | read | List purchase documents |
| `erply_save_customer` | **write** | Create or update customer |
| `erply_save_product` | **write** | Create or update product |
| `erply_create_sales_order` | **write** | Create sales order or offer |
| `erply_usage_status` | meta | Usage status (free-tier meter) |
| `erply_request_feature` | meta | Request a missing feature |
| `erply_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `erply_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/erply/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `erply_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `erply_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `erply_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
