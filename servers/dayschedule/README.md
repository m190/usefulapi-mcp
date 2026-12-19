# DaySchedule MCP by usefulapi

Use your [DaySchedule](https://dayschedule.com) account from Claude, Cursor, or any MCP client. Read bookings, invitees, availability and contacts, and book, reschedule, cancel or confirm appointments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://dayschedule.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://dayschedule.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http dayschedule https://dayschedule.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=dayschedule&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdayschedule.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "dayschedule": {
      "url": "https://dayschedule.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your DaySchedule credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/dayschedule/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **DaySchedule API key** (Settings → API keys) and your **DaySchedule region** (Global or India). The server validates the key and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `dayschedule_list_bookings` | read | List bookings |
| `dayschedule_get_booking` | read | Get a booking |
| `dayschedule_list_invitees` | read | List invitees of a booking |
| `dayschedule_get_invitee` | read | Get an invitee |
| `dayschedule_list_resources` | read | List event types |
| `dayschedule_get_resource` | read | Get an event type |
| `dayschedule_get_availability` | read | Get available time slots |
| `dayschedule_list_schedules` | read | List schedules |
| `dayschedule_get_schedule` | read | Get a schedule |
| `dayschedule_list_pages` | read | List booking pages |
| `dayschedule_get_page` | read | Get a booking page |
| `dayschedule_list_users` | read | List users |
| `dayschedule_get_user` | read | Get a user |
| `dayschedule_list_teams` | read | List teams |
| `dayschedule_list_workflows` | read | List workflows |
| `dayschedule_list_contacts` | read | List contacts |
| `dayschedule_get_contact` | read | Get a contact |
| `dayschedule_list_activities` | read | List contact activities |
| `dayschedule_create_booking` | **write** | Create a booking |
| `dayschedule_reschedule_booking` | **write** | Reschedule a booking |
| `dayschedule_cancel_booking` | **write** | Cancel a booking |
| `dayschedule_confirm_booking` | **write** | Confirm a booking |
| `dayschedule_usage_status` | meta | Usage status (free-tier meter) |
| `dayschedule_request_feature` | meta | Request a missing feature |
| `dayschedule_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `dayschedule_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/dayschedule/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `dayschedule_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `dayschedule_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `dayschedule_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
