# Booking Experts MCP by usefulapi

Use your [Booking Experts](https://www.bookingexperts.com) account from Claude, Cursor, or any MCP client. Read reservations, bookings, guests, invoices and availability, and add memos or record check-ins and check-outs. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://booking-experts.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://booking-experts.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http booking-experts https://booking-experts.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=booking-experts&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbooking-experts.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "booking-experts": {
      "url": "https://booking-experts.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Booking Experts credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/booking-experts/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Booking Experts API key** (Apps → Developers → New App, authentication method API key; copy it from the app's installation page). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `bookingexperts_get_subscription` | read | Get subscription |
| `bookingexperts_get_organization` | read | Get organization |
| `bookingexperts_list_administrations` | read | List administrations |
| `bookingexperts_get_administration` | read | Get administration |
| `bookingexperts_list_reservations` | read | List reservations |
| `bookingexperts_get_reservation` | read | Get reservation |
| `bookingexperts_list_bookings` | read | List bookings |
| `bookingexperts_get_booking` | read | Get booking |
| `bookingexperts_list_orders` | read | List orders |
| `bookingexperts_list_customers` | read | List customers |
| `bookingexperts_get_customer` | read | Get customer |
| `bookingexperts_list_guests` | read | List guests |
| `bookingexperts_list_rentable_types` | read | List rentable types |
| `bookingexperts_list_rentables` | read | List rentables |
| `bookingexperts_list_invoices` | read | List invoices |
| `bookingexperts_get_invoice` | read | Get invoice |
| `bookingexperts_list_payments` | read | List payments |
| `bookingexperts_list_extras` | read | List extras |
| `bookingexperts_list_agenda_periods` | read | List agenda periods |
| `bookingexperts_list_reviews` | read | List reviews |
| `bookingexperts_list_channels` | read | List channels |
| `bookingexperts_search_availability` | read | Search availability |
| `bookingexperts_get_rentable_type_availability` | read | Get rentable type availability |
| `bookingexperts_add_reservation_memo` | **write** | Add reservation memo |
| `bookingexperts_check_in_reservation` | **write** | Check in reservation |
| `bookingexperts_check_out_reservation` | **write** | Check out reservation |
| `bookingexperts_usage_status` | meta | Usage status (free-tier meter) |
| `bookingexperts_request_feature` | meta | Request a missing feature |
| `bookingexperts_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `bookingexperts_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/booking-experts/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `bookingexperts_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `bookingexperts_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `bookingexperts_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
