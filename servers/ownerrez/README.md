# OwnerRez MCP by usefulapi

Manage OwnerRez properties, bookings, guests, quotes and inquiries. Hosted, no local install.

**Live endpoint:** `https://ownerrez.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://ownerrez.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http ownerrez https://ownerrez.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=ownerrez&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fownerrez.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "ownerrez": {
      "url": "https://ownerrez.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your OwnerRez credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/ownerrez/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your **OwnerRez credentials**. They are validated, stored
per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `ownerrez_get_me` | read | Get current user |
| `ownerrez_list_properties` | read | List properties |
| `ownerrez_get_property` | read | Get a property |
| `ownerrez_list_bookings` | read | List bookings |
| `ownerrez_get_booking` | read | Get a booking |
| `ownerrez_list_guests` | read | List guests |
| `ownerrez_get_guest` | read | Get a guest |
| `ownerrez_list_quotes` | read | List quotes |
| `ownerrez_get_quote` | read | Get a quote |
| `ownerrez_list_listings` | read | List listings |
| `ownerrez_get_listing` | read | Get a listing |
| `ownerrez_list_listing_sites` | read | List listing sites |
| `ownerrez_list_owners` | read | List owners |
| `ownerrez_list_inquiries` | read | List inquiries |
| `ownerrez_list_messages` | read | List messages |
| `ownerrez_list_payments` | read | List payments |
| `ownerrez_get_payment` | read | Get a payment |
| `ownerrez_list_field_definitions` | read | List custom-field definitions |
| `ownerrez_request` | read | Raw read request |
| `ownerrez_create_guest` | **write** | Create a guest |
| `ownerrez_update_guest` | **write** | Update a guest |
| `ownerrez_create_booking` | **write** | Create a booking |
| `ownerrez_update_booking` | **write** | Update a booking |
| `ownerrez_create_quote` | **write** | Create a quote |
| `ownerrez_create_message` | **write** | Create a message |
| `ownerrez_usage_status` | meta | Usage status (free-tier meter) |
| `ownerrez_request_feature` | meta | Request a missing feature |
| `ownerrez_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `ownerrez_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/ownerrez/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `ownerrez_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `ownerrez_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `ownerrez_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT
