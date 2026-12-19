# Skroutz MCP by usefulapi

Use your [Skroutz](https://www.skroutz.gr) merchant account from Claude, Cursor, or any MCP client. Read orders and FBS purchase orders, create purchase orders and suppliers, and validate or apply inventory batches. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://skroutz.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://skroutz.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http skroutz https://skroutz.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=skroutz&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fskroutz.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "skroutz": {
      "url": "https://skroutz.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Skroutz credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/skroutz/

<!-- connect:end (generated above, edit below) -->

On first connect you provide two tokens: the **ecommerce token** (Merchants → Services → Skroutz Marketplace) and the **Products token** (Merchants → Products → Feed Updates), both for the same shop, which you confirm on the login page. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `skroutz_get_order` | read | Get a Skroutz order |
| `skroutz_list_fbs_products` | read | List FBS products |
| `skroutz_list_fbs_purchase_orders` | read | List FBS purchase orders |
| `skroutz_get_fbs_purchase_order_lines` | read | Get FBS purchase order lines |
| `skroutz_list_fbs_suppliers` | read | List FBS suppliers |
| `skroutz_create_fbs_purchase_order` | **write** | Create FBS purchase order |
| `skroutz_create_fbs_supplier` | **write** | Create FBS supplier |
| `skroutz_update_fbs_supplier` | **write** | Update FBS supplier |
| `skroutz_validate_inventory_batch` | read | Validate Skroutz inventory batch |
| `skroutz_update_product` | **write** | Update one Skroutz product |
| `skroutz_update_inventory_batch` | **write** | Update Skroutz inventory batch |
| `skroutz_get_inventory_batch_status` | read | Get Skroutz inventory batch status |
| `skroutz_fbs_purchase_order_report` | read | FBS purchase order completion report |
| `skroutz_usage_status` | meta | Usage status (free-tier meter) |
| `skroutz_request_feature` | meta | Request a missing feature |
| `skroutz_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `skroutz_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/skroutz/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `skroutz_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `skroutz_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `skroutz_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
