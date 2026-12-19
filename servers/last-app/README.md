# Last.app MCP by usefulapi

Use your [Last.app](https://last.app) account from Claude, Cursor, or any MCP client. Read tabs, bills, payments, customers, reservations and menus, and create or cancel reservations. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://last-app.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://last-app.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http last-app https://last-app.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=last-app&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Flast-app.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "last-app": {
      "url": "https://last-app.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Last.app credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/last-app/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Last.app integrator API token** (from the Last.app developer portal) and an optional **organization id** (the UUID of your restaurant group). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `lastapp_list_organizations` | read | List organizations |
| `lastapp_list_locations` | read | List locations |
| `lastapp_get_location` | read | Get a location |
| `lastapp_list_floorplans` | read | List floorplans |
| `lastapp_get_floorplan` | read | Get a floorplan |
| `lastapp_list_catalogs` | read | List catalogs |
| `lastapp_get_catalog` | read | Get a catalog |
| `lastapp_list_schedules` | read | List schedules |
| `lastapp_list_tabs` | read | List tabs |
| `lastapp_get_tab` | read | Get a tab |
| `lastapp_get_order_status` | read | Get order status |
| `lastapp_list_bills` | read | List bills |
| `lastapp_get_bill` | read | Get a bill |
| `lastapp_list_payments` | read | List payments |
| `lastapp_get_payment` | read | Get a payment |
| `lastapp_list_customers` | read | List customers |
| `lastapp_get_customer` | read | Get a customer |
| `lastapp_list_customer_points` | read | List customer points |
| `lastapp_list_promotions` | read | List promotions |
| `lastapp_get_promotion` | read | Get a promotion |
| `lastapp_list_reservations` | read | List reservations |
| `lastapp_get_reservation` | read | Get a reservation |
| `lastapp_get_reservation_availability` | read | Get reservation availability |
| `lastapp_list_reservation_zones` | read | List reservation zones |
| `lastapp_list_employees` | read | List employees |
| `lastapp_list_reviews` | read | List reviews |
| `lastapp_create_reservation` | **write** | Create a reservation |
| `lastapp_cancel_reservation` | **write** | Cancel a reservation |
| `lastapp_usage_status` | meta | Usage status (free-tier meter) |
| `lastapp_request_feature` | meta | Request a missing feature |
| `lastapp_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `lastapp_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/last-app/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `lastapp_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `lastapp_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `lastapp_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
