# Kisi MCP by usefulapi

Use [Kisi](https://www.getkisi.com) from Claude, Cursor, or any MCP client — read Kisi places, doors, users, groups, access rights and access logs (no unlocking).
Hosted, no local install: connect with your own Kisi credentials.

**Live endpoint:** `https://kisi.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/kisi

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://kisi.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http kisi https://kisi.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=kisi&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fkisi.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "kisi": {
      "url": "https://kisi.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Kisi credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/kisi/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Kisi API key**.
Your credentials are validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `kisi_get_current_user` | read | Get the current user |
| `kisi_get_organization` | read | Get the organization |
| `kisi_list_places` | read | List places |
| `kisi_get_place` | read | Get a place |
| `kisi_list_locks` | read | List locks (doors) |
| `kisi_get_lock` | read | Get a lock (door) |
| `kisi_list_groups` | read | List access groups |
| `kisi_get_group` | read | Get an access group |
| `kisi_list_group_locks` | read | List a group's locks |
| `kisi_list_users` | read | List users |
| `kisi_get_user` | read | Get a user |
| `kisi_list_role_assignments` | read | List role assignments (access rights) |
| `kisi_list_cards` | read | List access cards |
| `kisi_list_presences` | read | List presences at a place |
| `kisi_list_schedules` | read | List schedules |
| `kisi_list_controllers` | read | List controllers |
| `kisi_list_readers` | read | List readers |
| `kisi_search_events` | **write** | Search access events |
| `kisi_get_event_set` | read | Get an event set page |
| `kisi_list_event_types` | read | List event types |
| `kisi_usage_status` | meta | Usage status (free-tier meter) |
| `kisi_request_feature` | meta | Request a missing feature |
| `kisi_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `kisi_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/kisi/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `kisi_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `kisi_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `kisi_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Kisi.
