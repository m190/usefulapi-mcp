# iGMS MCP by usefulapi

Use your [iGMS](https://www.igms.com) account from Claude, Cursor, or any MCP client. Read properties, listings, calendars and cleaning tasks, and change calendar prices and availability, list or unlist properties on Airbnb, and manage cleaning tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://igms.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://igms.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http igms https://igms.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=igms&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Figms.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "igms": {
      "url": "https://igms.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your iGMS account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/igms/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to iGMS and approve access. The server stores the token per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `igms_get_company` | read | Get the company |
| `igms_list_team_members` | read | List team members |
| `igms_list_properties` | read | List properties |
| `igms_get_property` | read | Get a property |
| `igms_list_listings` | read | List listings |
| `igms_list_hosts` | read | List hosts |
| `igms_list_tasks` | read | List tasks |
| `igms_task_workload_report` | read | Task workload report |
| `igms_get_calendar` | read | Get a property calendar |
| `igms_get_request_status` | read | Get a queued request's status |
| `igms_set_calendar` | **write** | Set calendar price, availability or minimum stay |
| `igms_set_listing_status` | **write** | List or unlist a property |
| `igms_create_task` | **write** | Create a cleaning task |
| `igms_update_task` | **write** | Update a task |
| `igms_cancel_task` | **write** | Cancel a task |
| `igms_usage_status` | meta | Usage status (free-tier meter) |
| `igms_request_feature` | meta | Request a missing feature |
| `igms_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `igms_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/igms/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `igms_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `igms_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `igms_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
