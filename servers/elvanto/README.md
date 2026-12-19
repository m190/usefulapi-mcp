# Elvanto MCP by usefulapi

Use [Elvanto](https://www.elvanto.com) from Claude, Cursor, or any MCP client — look up people, groups, service rosters, songs, follow-up flows and giving records.
Hosted, no local install: connect with your own Elvanto credentials.

**Live endpoint:** `https://elvanto.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/elvanto

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://elvanto.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http elvanto https://elvanto.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=elvanto&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Felvanto.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "elvanto": {
      "url": "https://elvanto.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Elvanto credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/elvanto/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Elvanto API key** (Settings → Account Settings → API, administrators only).
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `elvanto_list_people` | read | List people |
| `elvanto_search_people` | read | Search people |
| `elvanto_get_person` | read | Get one person |
| `elvanto_list_people_categories` | read | List people categories |
| `elvanto_list_custom_fields` | read | List custom person fields |
| `elvanto_list_groups` | read | List groups |
| `elvanto_get_group` | read | Get one group |
| `elvanto_list_services` | read | List services |
| `elvanto_get_service` | read | Get one service |
| `elvanto_list_songs` | read | List songs |
| `elvanto_list_song_arrangements` | read | List a song's arrangements |
| `elvanto_list_calendars` | read | List calendars |
| `elvanto_list_calendar_events` | read | List calendar events |
| `elvanto_list_people_flows` | read | List people flows |
| `elvanto_list_people_flow_steps` | read | List a people flow's steps |
| `elvanto_list_people_flow_step_people` | read | List people in a flow step |
| `elvanto_list_financial_categories` | read | List financial categories |
| `elvanto_list_transactions` | read | List giving transactions |
| `elvanto_create_person` | **write** | Create a person |
| `elvanto_update_person` | **write** | Update a person |
| `elvanto_add_person_to_group` | **write** | Add a person to a group |
| `elvanto_add_person_to_flow_step` | **write** | Add a person to a people-flow step |
| `elvanto_create_calendar_event` | **write** | Create a calendar event |
| `elvanto_usage_status` | meta | Usage status (free-tier meter) |
| `elvanto_request_feature` | meta | Request a missing feature |
| `elvanto_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `elvanto_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/elvanto/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `elvanto_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `elvanto_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `elvanto_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Elvanto.
