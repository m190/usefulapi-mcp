# Zoho Inventory MCP by usefulapi

Use your [Zoho Inventory](https://www.zoho.com/inventory/) account from Claude, Cursor, or any MCP client. Read items, contacts, sales orders, invoices, purchase orders and bills, and create contacts, create sales orders and confirm them. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://zoho-inventory.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://zoho-inventory.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http zoho-inventory https://zoho-inventory.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=zoho-inventory&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fzoho-inventory.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "zoho-inventory": {
      "url": "https://zoho-inventory.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Zoho Inventory account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/zoho-inventory/

<!-- connect:end (generated above, edit below) -->

On first connect you pick your **Zoho data centre**, then sign in to Zoho and approve access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `zohoinventory_list_organizations` | read | List organizations |
| `zohoinventory_list_items` | read | List items |
| `zohoinventory_get_item` | read | Get an item |
| `zohoinventory_list_contacts` | read | List contacts |
| `zohoinventory_get_contact` | read | Get a contact |
| `zohoinventory_create_contact` | **write** | Create a contact |
| `zohoinventory_list_salesorders` | read | List sales orders |
| `zohoinventory_get_salesorder` | read | Get a sales order |
| `zohoinventory_create_salesorder` | **write** | Create a sales order |
| `zohoinventory_confirm_salesorder` | **write** | Confirm a sales order |
| `zohoinventory_list_invoices` | read | List invoices |
| `zohoinventory_get_invoice` | read | Get an invoice |
| `zohoinventory_list_purchaseorders` | read | List purchase orders |
| `zohoinventory_get_purchaseorder` | read | Get a purchase order |
| `zohoinventory_list_bills` | read | List bills |
| `zohoinventory_usage_status` | meta | Usage status (free-tier meter) |
| `zohoinventory_request_feature` | meta | Request a missing feature |
| `zohoinventory_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `zohoinventory_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/zoho-inventory/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `zohoinventory_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `zohoinventory_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `zohoinventory_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
