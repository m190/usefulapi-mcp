# Clockodo MCP by usefulapi

Use your [Clockodo](https://www.clockodo.com/en/) account from Claude, Cursor, or any MCP client. It reads time entries, co-workers, customers and projects, and it can book or change time entries. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://clockodo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://clockodo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http clockodo https://clockodo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=clockodo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fclockodo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "clockodo": {
      "url": "https://clockodo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Clockodo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/clockodo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Clockodo login email** and **Clockodo personal API key** (Clockodo → Personal data). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `clockodo_get_me` | read | Get the current user |
| `clockodo_list_users` | read | List co-workers |
| `clockodo_list_customers` | read | List customers |
| `clockodo_list_projects` | read | List projects |
| `clockodo_list_services` | read | List services |
| `clockodo_list_rates` | read | List hourly rates |
| `clockodo_list_time_entries` | read | List time entries |
| `clockodo_get_time_entry` | read | Get a time entry |
| `clockodo_get_running_clock` | read | Get the running clock |
| `clockodo_create_time_entry` | **write** | Create a time entry |
| `clockodo_update_time_entry` | **write** | Update a time entry |
| `clockodo_usage_status` | meta | Usage status (free-tier meter) |
| `clockodo_request_feature` | meta | Request a missing feature |
| `clockodo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `clockodo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/clockodo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `clockodo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `clockodo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `clockodo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
