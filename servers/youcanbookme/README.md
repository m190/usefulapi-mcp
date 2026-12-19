# YouCanBook.me MCP by usefulapi

Manage your YouCanBook.me scheduling from Claude, Cursor, or any MCP client — read and edit bookings, booking pages, appointment types, team members and locations.

**Live endpoint:** `https://youcanbookme.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/youcanbookme

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://youcanbookme.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http youcanbookme https://youcanbookme.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=youcanbookme&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fyoucanbookme.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "youcanbookme": {
      "url": "https://youcanbookme.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your YouCanBook.me credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/youcanbookme/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste **two** values — your **Account ID** and **API key** (YCBM dashboard → My Account → Security). They're sent as HTTP Basic auth; your Account ID is your stable identity for metering.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `youcanbookme_list_bookings` | read | List bookings |
| `youcanbookme_get_booking` | read | Get a booking |
| `youcanbookme_list_profiles` | read | List profiles (booking pages) |
| `youcanbookme_get_profile` | read | Get a profile (booking page) |
| `youcanbookme_list_team_members` | read | List a profile's team members |
| `youcanbookme_list_appointment_types` | read | List a profile's appointment types |
| `youcanbookme_list_locations` | read | List a profile's locations |
| `youcanbookme_list_available_accounts` | read | List available accounts (calendars) |
| `youcanbookme_request` | read | Raw read request |
| `youcanbookme_create_booking` | **write** | Create a booking |
| `youcanbookme_update_booking` | **write** | Update a booking |
| `youcanbookme_cancel_booking` | **write** | Cancel a booking |
| `youcanbookme_update_profile` | **write** | Update a profile (booking page) |
| `youcanbookme_create_appointment_type` | **write** | Create an appointment type |
| `youcanbookme_update_appointment_type` | **write** | Update an appointment type |
| `youcanbookme_create_team_member` | **write** | Add a team member |
| `youcanbookme_update_team_member` | **write** | Update a team member |
| `youcanbookme_create_location` | **write** | Add a location |
| `youcanbookme_create_one_time_link` | **write** | Create a one-time booking link |
| `youcanbookme_list_booking_webhooks` | read | List booking webhooks of a booking page |
| `youcanbookme_add_booking_webhook` | **write** | Add a booking webhook to a booking page |
| `youcanbookme_remove_booking_webhook` | **write** | Remove a booking webhook from a booking page |
| `youcanbookme_usage_status` | meta | Usage status (free-tier meter) |
| `youcanbookme_request_feature` | meta | Request a missing feature |
| `youcanbookme_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `youcanbookme_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/youcanbookme/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `youcanbookme_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `youcanbookme_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `youcanbookme_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by YouCanBook.me.
