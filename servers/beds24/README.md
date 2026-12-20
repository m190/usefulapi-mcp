# Beds24 MCP by usefulapi

Use [Beds24](https://beds24.com) from Claude, Cursor, or any MCP client — check bookings, quote stays, read guest messages and reviews, and update your calendar.
Hosted, no local install: connect with your own Beds24 credentials.

**Live endpoint:** `https://beds24.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/beds24

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://beds24.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http beds24 https://beds24.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=beds24&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbeds24.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "beds24": {
      "url": "https://beds24.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Beds24 credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/beds24/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide a **Beds24 invite code** (or a refresh or read-only long life token) from Beds24 → Settings → Account → API.
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `beds24_get_token_details` | read | Get token details |
| `beds24_list_properties` | read | List properties |
| `beds24_list_bookings` | read | List bookings |
| `beds24_get_booking` | read | Get a booking |
| `beds24_list_booking_messages` | read | List booking messages |
| `beds24_list_booking_invoices` | read | List booking invoices |
| `beds24_get_room_offers` | read | Get room offers (quote) |
| `beds24_get_room_availability` | read | Get room availability |
| `beds24_get_unit_bookings` | read | Get unit bookings (occupancy grid) |
| `beds24_get_room_calendar` | read | Get room calendar |
| `beds24_list_fixed_prices` | read | List fixed prices |
| `beds24_list_booking_com_reviews` | read | List Booking.com reviews |
| `beds24_list_airbnb_reviews` | read | List Airbnb reviews |
| `beds24_get_channel_settings` | read | Get channel settings |
| `beds24_create_booking` | **write** | Create a booking |
| `beds24_update_booking` | **write** | Update a booking |
| `beds24_send_booking_message` | **write** | Send a booking message |
| `beds24_mark_messages_read` | **write** | Mark messages read |
| `beds24_update_room_calendar` | **write** | Update room calendar |
| `beds24_create_property` | **write** | Create a property |
| `beds24_create_room_type` | **write** | Add room types to a property |
| `beds24_update_property` | **write** | Update a property and its rooms |
| `beds24_usage_status` | meta | Usage status (free-tier meter) |
| `beds24_request_feature` | meta | Request a missing feature |
| `beds24_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `beds24_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/beds24/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `beds24_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `beds24_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `beds24_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Beds24.
