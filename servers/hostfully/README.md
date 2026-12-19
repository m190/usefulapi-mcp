# Hostfully MCP by usefulapi

Use [Hostfully](https://www.hostfully.com) from Claude, Cursor, or any MCP client — check properties, calendars, leads, quotes, guests and messages, and reply to guests.
Hosted, no local install: connect with your own Hostfully credentials.

**Live endpoint:** `https://hostfully.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/hostfully

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hostfully.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hostfully https://hostfully.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hostfully&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhostfully.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hostfully": {
      "url": "https://hostfully.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Hostfully credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hostfully/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Hostfully agency API key** (Agency Settings), plus an optional default agency UID and a sandbox toggle.
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hostfully_list_agencies` | read | List agencies |
| `hostfully_list_properties` | read | List properties |
| `hostfully_get_property` | read | Get one property |
| `hostfully_get_property_calendar` | read | Get a property's calendar |
| `hostfully_get_pricing_periods` | read | Get pricing periods |
| `hostfully_search_leads` | read | Search leads and bookings |
| `hostfully_get_lead` | read | Get one lead or booking |
| `hostfully_calculate_quote` | read | Calculate a stay quote |
| `hostfully_list_orders` | read | List orders |
| `hostfully_list_threads` | read | List message threads |
| `hostfully_list_messages` | read | List messages |
| `hostfully_list_guests` | read | List guests |
| `hostfully_list_jobs` | read | List jobs |
| `hostfully_list_services` | read | List services |
| `hostfully_list_reviews` | read | List guest reviews |
| `hostfully_list_owners` | read | List property owners |
| `hostfully_create_lead` | **write** | Create a calendar block or inquiry |
| `hostfully_update_lead` | **write** | Update a lead's notes or guest details |
| `hostfully_send_message` | **write** | Send a message to a guest |
| `hostfully_create_job` | **write** | Schedule a job |
| `hostfully_usage_status` | meta | Usage status (free-tier meter) |
| `hostfully_request_feature` | meta | Request a missing feature |
| `hostfully_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hostfully_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hostfully/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hostfully_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hostfully_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hostfully_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Hostfully.
