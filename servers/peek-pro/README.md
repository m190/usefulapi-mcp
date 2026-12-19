# Peek Pro MCP by usefulapi

Use your [Peek Pro](https://www.peek.com) account from Claude, Cursor, or any MCP client. Read products, availability and bookings, and reserve, confirm, change or cancel bookings. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://peek-pro.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://peek-pro.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http peek-pro https://peek-pro.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=peek-pro&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpeek-pro.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "peek-pro": {
      "url": "https://peek-pro.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Peek Pro credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/peek-pro/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Peek Pro OCTO API key** (in Peek Pro under Configuration → OCTO → Open API; the Admin role is needed). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `peekpro_get_supplier` | read | Get supplier |
| `peekpro_list_products` | read | List products |
| `peekpro_get_product` | read | Get a product |
| `peekpro_get_availability_calendar` | read | Get availability calendar |
| `peekpro_get_availability` | read | Get availability slots |
| `peekpro_list_bookings` | read | List bookings |
| `peekpro_get_booking` | read | Get a booking |
| `peekpro_create_booking` | **write** | Create a booking (reserve) |
| `peekpro_update_booking` | **write** | Update a booking |
| `peekpro_confirm_booking` | **write** | Confirm a booking |
| `peekpro_cancel_booking` | **write** | Cancel a booking |
| `peekpro_extend_booking` | **write** | Extend a hold |
| `peekpro_usage_status` | meta | Usage status (free-tier meter) |
| `peekpro_request_feature` | meta | Request a missing feature |
| `peekpro_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `peekpro_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/peek-pro/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `peekpro_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `peekpro_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `peekpro_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
