# Lodgix MCP by usefulapi

Use your [Lodgix](https://www.lodgix.com) account from Claude, Cursor, or any MCP client. It reads properties, rates, daily overrides, availability, reservations, guests, owners, work orders, team members and rental expenses. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://lodgix.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://lodgix.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http lodgix https://lodgix.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=lodgix&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Flodgix.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "lodgix": {
      "url": "https://lodgix.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Lodgix credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/lodgix/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Lodgix API key** (Lodgix → Account → API Keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `lodgix_get_account` | read | Get the current account |
| `lodgix_list_properties` | read | List properties |
| `lodgix_get_property` | read | Get a property |
| `lodgix_list_property_rates` | read | List property rates |
| `lodgix_list_property_overrides` | read | List daily rate overrides |
| `lodgix_list_property_reviews` | read | List property reviews |
| `lodgix_list_property_icalendars` | read | List iCalendar links |
| `lodgix_get_availability` | read | Get available properties |
| `lodgix_list_reservations` | read | List reservations |
| `lodgix_get_reservation` | read | Get a reservation |
| `lodgix_list_guests` | read | List guests |
| `lodgix_get_guest` | read | Get a guest |
| `lodgix_list_owners` | read | List owners |
| `lodgix_get_owner` | read | Get an owner |
| `lodgix_list_work_orders` | read | List work orders |
| `lodgix_get_work_order` | read | Get a work order |
| `lodgix_list_team_members` | read | List team members |
| `lodgix_list_rental_expenses` | read | List rental expenses |
| `lodgix_usage_status` | meta | Usage status (free-tier meter) |
| `lodgix_request_feature` | meta | Request a missing feature |
| `lodgix_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `lodgix_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/lodgix/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `lodgix_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `lodgix_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `lodgix_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
