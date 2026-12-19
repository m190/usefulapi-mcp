# HQ Rental Software MCP by usefulapi

Use your [HQ Rental Software](https://hqrentalsoftware.com) account from Claude, Cursor, or any MCP client. Read reservations, availability and prices, fleet, rates, customers and invoices, and add a comment, assign a vehicle or set a reservation status. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://hq-rental.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hq-rental.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hq-rental https://hq-rental.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hq-rental&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhq-rental.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hq-rental": {
      "url": "https://hq-rental.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your HQ Rental Software credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hq-rental/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **tenant token** (Settings → Integrations → Api Token), a **user token** (Settings → Users → open the user → Generate new token) and a **region** (the API host). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hqrental_list_reservations` | read | List reservations |
| `hqrental_get_reservation` | read | Get reservation |
| `hqrental_list_reservation_payments` | read | List reservation payments |
| `hqrental_list_reservation_comments` | read | List reservation comments |
| `hqrental_list_available_vehicles` | read | List vehicles available for a reservation |
| `hqrental_check_availability` | read | Check availability and prices |
| `hqrental_list_quotes` | read | List quotes |
| `hqrental_list_booking_attempts` | read | List abandoned booking attempts |
| `hqrental_get_daily_manifest` | read | Get daily manifest |
| `hqrental_list_fines` | read | List fines |
| `hqrental_list_contact_categories` | read | List contact categories |
| `hqrental_list_contacts` | read | List contacts (customers) |
| `hqrental_get_contact` | read | Get contact |
| `hqrental_list_vehicles` | read | List vehicles |
| `hqrental_get_vehicle` | read | Get vehicle |
| `hqrental_list_vehicle_damages` | read | List vehicle damages |
| `hqrental_list_vehicle_types` | read | List vehicle types |
| `hqrental_list_locations` | read | List locations |
| `hqrental_list_additional_charges` | read | List additional charges |
| `hqrental_list_repair_orders` | read | List repair orders |
| `hqrental_list_rates` | read | List rates |
| `hqrental_list_rate_types` | read | List rate types |
| `hqrental_list_invoices` | read | List invoices |
| `hqrental_get_invoice` | read | Get invoice |
| `hqrental_list_invoice_payments` | read | List invoice payments |
| `hqrental_add_reservation_comment` | **write** | Add reservation comment |
| `hqrental_assign_vehicle` | **write** | Assign vehicle to reservation |
| `hqrental_set_reservation_status` | **write** | Set reservation status |
| `hqrental_usage_status` | meta | Usage status (free-tier meter) |
| `hqrental_request_feature` | meta | Request a missing feature |
| `hqrental_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hqrental_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hq-rental/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hqrental_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hqrental_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hqrental_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
