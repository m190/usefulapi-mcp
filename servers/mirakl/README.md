# Mirakl Seller MCP by usefulapi

Use your [Mirakl](https://www.mirakl.com) account from Claude, Cursor, or any MCP client. Read orders, offers and buyer messages of one seller shop, and accept orders, set tracking, ship orders, change offer price or stock, and reply to buyers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mirakl.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mirakl.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mirakl https://mirakl.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mirakl&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmirakl.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mirakl": {
      "url": "https://mirakl.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mirakl Seller credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mirakl/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Marketplace** (Empik, Rue du Commerce, Decathlon EU or Worten), your **Shop API key** (create it in your marketplace seller back office, in the API section), and optionally the numeric **Shop id** (only for a key that covers several shops). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mirakl_get_account` | read | Get shop account |
| `mirakl_list_channels` | read | List channels |
| `mirakl_list_carriers` | read | List shipping carriers |
| `mirakl_list_reasons` | read | List reasons |
| `mirakl_list_invoices` | read | List invoices |
| `mirakl_list_orders` | read | List orders |
| `mirakl_get_order` | read | Get an order |
| `mirakl_list_offers` | read | List offers |
| `mirakl_get_offer` | read | Get an offer |
| `mirakl_list_returns` | read | List returns |
| `mirakl_list_message_threads` | read | List message threads |
| `mirakl_get_message_thread` | read | Get a message thread |
| `mirakl_accept_order_lines` | **write** | Accept or refuse order lines |
| `mirakl_update_order_tracking` | **write** | Set order tracking |
| `mirakl_ship_order` | **write** | Mark an order shipped |
| `mirakl_update_offer` | **write** | Update one offer's price or stock |
| `mirakl_reply_to_thread` | **write** | Reply to a message thread |
| `mirakl_usage_status` | meta | Usage status (free-tier meter) |
| `mirakl_request_feature` | meta | Request a missing feature |
| `mirakl_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mirakl_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mirakl/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mirakl_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mirakl_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mirakl_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
