# Redo MCP by usefulapi

Use your [Redo](https://getredo.com) account from Claude, Cursor, or any MCP client. Read returns, orders, stock, inbound shipments and invoices, and comment on returns or set their status. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://redo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://redo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http redo https://redo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=redo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fredo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "redo": {
      "url": "https://redo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Redo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/redo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Store ID** (Redo Dashboard → Settings → Developer → General) and an **API secret** (Settings → Developer → Add API Client; Redo shows it once). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `redo_list_returns` | read | List returns |
| `redo_get_return` | read | Get a return |
| `redo_get_return_status` | read | Get return status |
| `redo_list_return_tags` | read | List return tags |
| `redo_get_order` | read | Get an order |
| `redo_get_customer` | read | Get a customer |
| `redo_list_inventory_items` | read | List inventory items |
| `redo_get_inventory_item` | read | Get an inventory item |
| `redo_list_inventory_levels` | read | List inventory levels |
| `redo_get_inventory_level` | read | Get an inventory level |
| `redo_list_inbound_shipments` | read | List inbound shipments |
| `redo_get_inbound_shipment` | read | Get an inbound shipment |
| `redo_list_invoices` | read | List invoices |
| `redo_list_bundles` | read | List bundles |
| `redo_list_webhooks` | read | List webhooks |
| `redo_list_checkout_experiences` | read | List checkout experiences |
| `redo_create_return_comment` | **write** | Add a return comment |
| `redo_update_return_status` | **write** | Update return status |
| `redo_upsert_customer` | **write** | Create or update a customer |
| `redo_usage_status` | meta | Usage status (free-tier meter) |
| `redo_request_feature` | meta | Request a missing feature |
| `redo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `redo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/redo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `redo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `redo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `redo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
