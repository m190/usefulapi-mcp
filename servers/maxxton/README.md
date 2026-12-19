# Maxxton MCP by usefulapi

Use your [Maxxton](https://www.maxxton.com) account from Claude, Cursor, or any MCP client. Read reservations, units, availability, customers, owners, invoices and housekeeping tasks; the server has no write tools. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://maxxton.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://maxxton.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http maxxton https://maxxton.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=maxxton&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmaxxton.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "maxxton": {
      "url": "https://maxxton.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Maxxton credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/maxxton/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **API user login name**, **API key** and a **concern code** from Maxxton (Integration Manager → API users), and choose the production or acceptance environment. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `maxxton_list_reservations` | read | List reservations |
| `maxxton_get_reservation_details` | read | Get reservation details |
| `maxxton_list_reservation_payments` | read | List reservation payments |
| `maxxton_list_units` | read | List units |
| `maxxton_get_unit` | read | Get unit |
| `maxxton_list_accommodation_types` | read | List accommodation types |
| `maxxton_check_availability` | read | Check availability |
| `maxxton_list_locations` | read | List locations |
| `maxxton_list_owners` | read | List owners |
| `maxxton_get_owner` | read | Get owner |
| `maxxton_list_customers` | read | List customers |
| `maxxton_get_customer` | read | Get customer |
| `maxxton_list_invoices` | read | List invoices |
| `maxxton_list_housekeeping_tasks` | read | List housekeeping tasks |
| `maxxton_usage_status` | meta | Usage status (free-tier meter) |
| `maxxton_request_feature` | meta | Request a missing feature |
| `maxxton_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `maxxton_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/maxxton/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `maxxton_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `maxxton_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `maxxton_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
