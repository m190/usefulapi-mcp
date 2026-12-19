# OfficeRnD MCP by usefulapi

Use [OfficeRnD](https://www.officernd.com) from Claude, Cursor, or any MCP client — browse members, bookings, memberships, contracts, payments and tickets, and optionally create members, bookings and tickets.
Hosted, no local install: connect with your own OfficeRnD credentials.

**Live endpoint:** `https://officernd.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/officernd

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://officernd.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http officernd https://officernd.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=officernd&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fofficernd.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "officernd": {
      "url": "https://officernd.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your OfficeRnD credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/officernd/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **OfficeRnD organization slug**, **client ID** and **client secret** (Settings > Developer Tools), with a read-only or read + write choice.
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `officernd_get_organization` | read | Get the organization |
| `officernd_list_locations` | read | List locations |
| `officernd_list_members` | read | List members |
| `officernd_get_member` | read | Get one member |
| `officernd_list_companies` | read | List companies |
| `officernd_list_resources` | read | List resources |
| `officernd_list_bookings` | read | List bookings |
| `officernd_list_booking_occurrences` | read | List booking occurrences |
| `officernd_get_booking` | read | Get one booking |
| `officernd_list_memberships` | read | List memberships |
| `officernd_list_contracts` | read | List contracts |
| `officernd_list_checkins` | read | List check-ins |
| `officernd_list_payments` | read | List invoices and payments |
| `officernd_list_tickets` | read | List helpdesk tickets |
| `officernd_list_ticket_options` | read | List ticket options |
| `officernd_create_member` | **write** | Create a member |
| `officernd_update_member` | **write** | Update a member |
| `officernd_create_booking` | **write** | Create a booking |
| `officernd_create_ticket` | **write** | Open a helpdesk ticket |
| `officernd_add_ticket_comment` | **write** | Comment on a ticket |
| `officernd_list_plans` | read | List plans |
| `officernd_create_membership` | **write** | Create a membership |
| `officernd_update_membership` | **write** | Change or end a membership |
| `officernd_create_contract` | **write** | Create a contract |
| `officernd_usage_status` | meta | Usage status (free-tier meter) |
| `officernd_request_feature` | meta | Request a missing feature |
| `officernd_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `officernd_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/officernd/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `officernd_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `officernd_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `officernd_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by OfficeRnD.
