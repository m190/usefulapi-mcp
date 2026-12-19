# StatusCake MCP by usefulapi

Use [StatusCake](https://www.statuscake.com) from Claude, Cursor, or any MCP client — review uptime, SSL, pagespeed and heartbeat checks, uptime history, alerts and maintenance windows, and create checks.
Hosted, no local install: connect with your own StatusCake credentials.

**Live endpoint:** `https://statuscake.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/statuscake

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://statuscake.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http statuscake https://statuscake.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=statuscake&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fstatuscake.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "statuscake": {
      "url": "https://statuscake.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your StatusCake credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/statuscake/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **StatusCake API key** (Account → API Keys).
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `statuscake_list_uptime_checks` | read | List uptime checks |
| `statuscake_get_uptime_check` | read | Get one uptime check |
| `statuscake_get_uptime_history` | read | Get uptime check history |
| `statuscake_get_uptime_periods` | read | Get uptime check up/down periods |
| `statuscake_list_uptime_alerts` | read | List uptime check alerts |
| `statuscake_list_ssl_checks` | read | List SSL checks |
| `statuscake_get_ssl_check` | read | Get one SSL check |
| `statuscake_list_pagespeed_checks` | read | List pagespeed checks |
| `statuscake_get_pagespeed_history` | read | Get pagespeed check history |
| `statuscake_list_heartbeat_checks` | read | List heartbeat checks |
| `statuscake_get_heartbeat_check` | read | Get one heartbeat check |
| `statuscake_list_contact_groups` | read | List contact groups |
| `statuscake_list_maintenance_windows` | read | List maintenance windows |
| `statuscake_get_maintenance_window` | read | Get one maintenance window |
| `statuscake_list_uptime_locations` | read | List uptime monitoring locations |
| `statuscake_list_pagespeed_locations` | read | List pagespeed monitoring locations |
| `statuscake_create_uptime_check` | **write** | Create an uptime check |
| `statuscake_update_uptime_check` | **write** | Update an uptime check |
| `statuscake_create_ssl_check` | **write** | Create an SSL check |
| `statuscake_create_heartbeat_check` | **write** | Create a heartbeat check |
| `statuscake_create_maintenance_window` | **write** | Create a maintenance window |
| `statuscake_usage_status` | meta | Usage status (free-tier meter) |
| `statuscake_request_feature` | meta | Request a missing feature |
| `statuscake_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `statuscake_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/statuscake/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `statuscake_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `statuscake_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `statuscake_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by StatusCake.
