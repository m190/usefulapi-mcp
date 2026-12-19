# Imker SalesCRM MCP by usefulapi

Use your [Imker SalesCRM](https://imker.pl/salescrm/api/) account from Claude, Cursor, or any MCP client. Read products, orders and sales reports, and create or change discount codes in your shop. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://imker-salescrm.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://imker-salescrm.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http imker-salescrm https://imker-salescrm.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=imker-salescrm&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fimker-salescrm.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "imker-salescrm": {
      "url": "https://imker-salescrm.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Imker SalesCRM credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/imker-salescrm/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **shop subdomain** (the part before `.salescrm.pl` in your shop address) and an **Imker SalesCRM API key** (create it in the shop admin under Integracje → API; add the `write_data` scope if the assistant should create or change discount codes). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `imkersalescrm_list_products` | read | List products |
| `imkersalescrm_get_product` | read | Get product |
| `imkersalescrm_list_orders` | read | List orders |
| `imkersalescrm_get_order` | read | Get order |
| `imkersalescrm_list_order_statuses` | read | List order statuses |
| `imkersalescrm_list_delivery_types` | read | List delivery types |
| `imkersalescrm_list_discount_codes` | read | List discount codes |
| `imkersalescrm_get_discount_code` | read | Get discount code |
| `imkersalescrm_create_discount_code` | **write** | Create discount code |
| `imkersalescrm_update_discount_code` | **write** | Update discount code |
| `imkersalescrm_get_sales_report` | read | Get sales report |
| `imkersalescrm_usage_status` | meta | Usage status (free-tier meter) |
| `imkersalescrm_request_feature` | meta | Request a missing feature |
| `imkersalescrm_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `imkersalescrm_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/imker-salescrm/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `imkersalescrm_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `imkersalescrm_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `imkersalescrm_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
