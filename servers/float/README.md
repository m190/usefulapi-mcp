# Float MCP by usefulapi

Use your [Float](https://www.float.com) account from Claude,
Cursor, or any MCP client. Read people, projects, allocations, logged time and time off, and log hours on a project. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://float.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://float.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http float https://float.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=float&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffloat.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "float": {
      "url": "https://float.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Float credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/float/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Float API token** (Float → Account Settings → Integrations). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `float_list_people` | read | List people |
| `float_get_person` | read | Get a person |
| `float_list_departments` | read | List departments |
| `float_list_roles` | read | List roles |
| `float_list_statuses` | read | List person statuses |
| `float_list_clients` | read | List clients |
| `float_list_projects` | read | List projects |
| `float_get_project` | read | Get a project |
| `float_list_phases` | read | List phases |
| `float_list_project_tasks` | read | List project tasks |
| `float_list_milestones` | read | List milestones |
| `float_list_allocations` | read | List allocations |
| `float_list_logged_time` | read | List logged time |
| `float_list_timeoffs` | read | List time off |
| `float_list_timeoff_types` | read | List time off types |
| `float_list_team_holidays` | read | List team holidays |
| `float_list_public_holidays` | read | List public holidays |
| `float_report_people` | read | Report on people |
| `float_report_projects` | read | Report on projects |
| `float_log_time` | **write** | Log time |
| `float_usage_status` | meta | Usage status (free-tier meter) |
| `float_request_feature` | meta | Request a missing feature |
| `float_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `float_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/float/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `float_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `float_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `float_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
