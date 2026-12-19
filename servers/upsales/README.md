# Upsales MCP by usefulapi

Use your [Upsales](https://www.upsales.com) account from Claude, Cursor, or any MCP client. Read companies, contacts, orders, activities, appointments, tickets, products and custom fields, and create companies and activities. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://upsales.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://upsales.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http upsales https://upsales.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=upsales&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fupsales.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "upsales": {
      "url": "https://upsales.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Upsales credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/upsales/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Upsales API key** (an admin user creates it in Upsales settings). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `upsales_get_self` | read | Get the connected user |
| `upsales_list_users` | read | List users |
| `upsales_list_accounts` | read | List accounts |
| `upsales_get_account` | read | Get an account |
| `upsales_create_account` | **write** | Create an account |
| `upsales_list_contacts` | read | List contacts |
| `upsales_get_contact` | read | Get a contact |
| `upsales_list_orders` | read | List orders |
| `upsales_get_order` | read | Get an order |
| `upsales_list_order_stages` | read | List order stages |
| `upsales_list_agreements` | read | List agreements |
| `upsales_list_projects` | read | List projects |
| `upsales_list_products` | read | List products |
| `upsales_list_activities` | read | List activities |
| `upsales_get_activity` | read | Get an activity |
| `upsales_create_activity` | **write** | Create an activity |
| `upsales_list_appointments` | read | List appointments |
| `upsales_list_tickets` | read | List support tickets |
| `upsales_list_custom_fields` | read | List custom fields |
| `upsales_usage_status` | meta | Usage status (free-tier meter) |
| `upsales_request_feature` | meta | Request a missing feature |
| `upsales_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `upsales_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/upsales/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `upsales_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `upsales_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `upsales_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
