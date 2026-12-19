# BookingSync Smily MCP by usefulapi

Use your [BookingSync Smily](https://www.bookingsync.com) account from Claude, Cursor, or any MCP client. It reads rentals, availability, bookings, clients, reviews, rates, payments and inquiries, and creates or updates bookings and clients. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://bookingsync-smily.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://bookingsync-smily.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http bookingsync-smily https://bookingsync-smily.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=bookingsync-smily&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbookingsync-smily.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "bookingsync-smily": {
      "url": "https://bookingsync-smily.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your BookingSync Smily account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/bookingsync-smily/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to BookingSync Smily and approve access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `bookingsync_get_installation` | read | Get the installed account |
| `bookingsync_list_accounts` | read | List accounts |
| `bookingsync_list_rentals` | read | List rentals |
| `bookingsync_get_rental` | read | Get a rental |
| `bookingsync_search_rentals` | read | Search rentals by availability |
| `bookingsync_list_bookings` | read | List bookings |
| `bookingsync_get_booking` | read | Get a booking |
| `bookingsync_list_clients` | read | List clients |
| `bookingsync_get_client` | read | Get a client |
| `bookingsync_list_reviews` | read | List reviews |
| `bookingsync_get_review` | read | Get a review |
| `bookingsync_list_rates` | read | List rates |
| `bookingsync_list_payments` | read | List payments |
| `bookingsync_list_inquiries` | read | List inquiries |
| `bookingsync_get_inquiry` | read | Get an inquiry |
| `bookingsync_create_booking` | **write** | Create a booking |
| `bookingsync_update_booking` | **write** | Update a booking |
| `bookingsync_create_client` | **write** | Create a client |
| `bookingsync_update_client` | **write** | Update a client |
| `bookingsync_usage_status` | meta | Usage status (free-tier meter) |
| `bookingsync_request_feature` | meta | Request a missing feature |
| `bookingsync_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `bookingsync_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/bookingsync-smily/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `bookingsync_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `bookingsync_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `bookingsync_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
