# Redmine MCP by usefulapi

Use your [Redmine](https://www.redmine.org) account from Claude, Cursor, or any MCP client. Read projects, issues, time entries and the lookup lists, and create or update single issues or log single time entries. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://redmine.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://redmine.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http redmine https://redmine.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=redmine&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fredmine.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "redmine": {
      "url": "https://redmine.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Redmine credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/redmine/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **instance address** (the root https address, no path) and your **API key** (My account, API access key; the REST web service must be on under Administration, Settings, API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `redmine_get_current_user` | read | Get the current user |
| `redmine_list_projects` | read | List projects |
| `redmine_get_project` | read | Get project details |
| `redmine_list_issues` | read | List issues |
| `redmine_get_issue` | read | Get issue details |
| `redmine_list_time_entries` | read | List time entries |
| `redmine_list_trackers` | read | List trackers |
| `redmine_list_issue_statuses` | read | List issue statuses |
| `redmine_list_enumerations` | read | List priorities or activities |
| `redmine_create_issue` | **write** | Create an issue |
| `redmine_update_issue` | **write** | Update an issue or add a note |
| `redmine_add_time_entry` | **write** | Log time |
| `redmine_usage_status` | meta | Usage status (free-tier meter) |
| `redmine_request_feature` | meta | Request a missing feature |
| `redmine_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `redmine_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/redmine/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `redmine_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `redmine_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `redmine_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
