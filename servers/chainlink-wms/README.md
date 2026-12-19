# Chainlink WMS MCP by usefulapi

Use your [Chainlink WMS](https://chainlink.mx) account from Claude, Cursor, or any MCP client. Read products, stock, warehouse positions, receipts, pickings and transfers, and create or update products. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://chainlink-wms.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://chainlink-wms.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http chainlink-wms https://chainlink-wms.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=chainlink-wms&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fchainlink-wms.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "chainlink-wms": {
      "url": "https://chainlink-wms.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Chainlink WMS credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/chainlink-wms/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **instance name** (for empresa.chainlink.mx, enter empresa; company-owned domains are not supported yet), the **API client ID** and the **API client secret**. Create the client under Configuración › Clientes API, with only the scopes you need. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `chainlinkwms_list_products` | read | List products |
| `chainlinkwms_get_product` | read | Get a product |
| `chainlinkwms_list_product_categories` | read | List product categories |
| `chainlinkwms_list_stock_levels` | read | List stock levels |
| `chainlinkwms_list_stocks` | read | List stock records |
| `chainlinkwms_list_warehouses` | read | List warehouses |
| `chainlinkwms_list_warehouse_positions` | read | List warehouse positions |
| `chainlinkwms_list_entry_documents` | read | List entry documents |
| `chainlinkwms_get_entry_document` | read | Get an entry document |
| `chainlinkwms_list_receipts` | read | List receipts |
| `chainlinkwms_get_receipt` | read | Get a receipt |
| `chainlinkwms_list_exit_documents` | read | List exit documents |
| `chainlinkwms_get_exit_document` | read | Get an exit document |
| `chainlinkwms_list_pickings` | read | List pickings |
| `chainlinkwms_get_picking` | read | Get a picking |
| `chainlinkwms_list_waves` | read | List waves |
| `chainlinkwms_list_transfers` | read | List transfers |
| `chainlinkwms_list_transfer_orders` | read | List transfer orders |
| `chainlinkwms_list_clients` | read | List clients |
| `chainlinkwms_list_providers` | read | List providers |
| `chainlinkwms_create_product` | **write** | Create a product |
| `chainlinkwms_update_product` | **write** | Update a product |
| `chainlinkwms_usage_status` | meta | Usage status (free-tier meter) |
| `chainlinkwms_request_feature` | meta | Request a missing feature |
| `chainlinkwms_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `chainlinkwms_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/chainlink-wms/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `chainlinkwms_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `chainlinkwms_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `chainlinkwms_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
