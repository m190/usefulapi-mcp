# HotelBee MCP by usefulapi

Use your [HotelBee](https://hotelbee.co) account from Claude, Cursor, or any MCP client. It reads a hotel's property, rooms, room types, reservations, guests and the reservation change feed, and it changes nothing in HotelBee. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://hotelbee.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hotelbee.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hotelbee https://hotelbee.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hotelbee&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhotelbee.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hotelbee": {
      "url": "https://hotelbee.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your HotelBee credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hotelbee/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **HotelBee Partner API key** and your **property identifier**. Your hotel creates the key under **Settings → API → Partner API** with the reservations:read scope, plus property:read for property and room tools, guests:read for guest profiles, and folios:read for folio data; it is shown only once. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hotelbee_get_property` | read | Get property details |
| `hotelbee_list_rooms` | read | List rooms |
| `hotelbee_list_room_types` | read | List room types |
| `hotelbee_list_guest_categories` | read | List guest categories |
| `hotelbee_list_reservations` | read | List reservations |
| `hotelbee_get_reservation` | read | Get a reservation |
| `hotelbee_list_reservation_changes` | read | List reservation changes |
| `hotelbee_get_guest` | read | Get a guest profile |
| `hotelbee_usage_status` | meta | Usage status (free-tier meter) |
| `hotelbee_request_feature` | meta | Request a missing feature |
| `hotelbee_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hotelbee_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hotelbee/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hotelbee_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hotelbee_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hotelbee_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
