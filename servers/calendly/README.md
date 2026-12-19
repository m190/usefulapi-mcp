# Calendly MCP by usefulapi

Use your [Calendly](https://calendly.com) account from Claude, Cursor, or any MCP client. Read your meetings, invitees and open times, and cancel meetings or create single-use scheduling links. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://calendly.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://calendly.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http calendly https://calendly.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=calendly&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcalendly.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "calendly": {
      "url": "https://calendly.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Calendly account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/calendly/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to Calendly and approve access. The server stores the access per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `calendly_get_current_user` | read | Get the current user |
| `calendly_list_organization_memberships` | read | List organization memberships |
| `calendly_list_event_types` | read | List event types |
| `calendly_get_event_type` | read | Get an event type |
| `calendly_list_event_type_available_times` | read | List available times for an event type |
| `calendly_list_user_availability_schedules` | read | List availability schedules |
| `calendly_list_user_busy_times` | read | List busy times for a user |
| `calendly_list_scheduled_events` | read | List scheduled events |
| `calendly_get_scheduled_event` | read | Get a scheduled event |
| `calendly_list_event_invitees` | read | List invitees of a scheduled event |
| `calendly_cancel_scheduled_event` | **write** | Cancel a scheduled event |
| `calendly_create_scheduling_link` | **write** | Create a single-use scheduling link |
| `calendly_usage_status` | meta | Usage status (free-tier meter) |
| `calendly_request_feature` | meta | Request a missing feature |
| `calendly_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `calendly_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/calendly/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `calendly_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `calendly_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `calendly_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
