# Timely MCP by usefulapi

Use your [Timely](https://www.timely.com) account from Claude, Cursor, or any MCP client. It reads people, projects, clients, time entries and report totals, and it logs and edits time entries. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://timely.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://timely.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http timely https://timely.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=timely&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftimely.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "timely": {
      "url": "https://timely.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you enter your own Timely app's client ID and secret, then sign in with your Timely account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/timely/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **workspace ID** (the number in the Timely web address), the **application ID (client ID)** and the **application secret** of a Timely OAuth app. A workspace admin creates the app under **Settings → Devs**. Then you approve access in Timely. The server stores the secret encrypted per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `timely_get_current_user` | read | Get current user |
| `timely_list_users` | read | List users |
| `timely_list_teams` | read | List teams |
| `timely_list_clients` | read | List clients |
| `timely_list_projects` | read | List projects |
| `timely_get_project` | read | Get project |
| `timely_list_tags` | read | List tags |
| `timely_list_time_entries` | read | List time entries |
| `timely_get_time_entry` | read | Get time entry |
| `timely_list_tasks` | read | List tasks |
| `timely_get_report_totals` | read | Get report totals |
| `timely_create_time_entry` | **write** | Create time entry |
| `timely_update_time_entry` | **write** | Update time entry |
| `timely_usage_status` | meta | Usage status (free-tier meter) |
| `timely_request_feature` | meta | Request a missing feature |
| `timely_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `timely_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/timely/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `timely_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `timely_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `timely_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
