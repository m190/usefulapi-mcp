# CompanyCam MCP by usefulapi

Use your [CompanyCam](https://companycam.com) account from Claude, Cursor, or any MCP client. Search projects and photos, read tasks and time totals, and add comments or tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://companycam.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://companycam.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http companycam https://companycam.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=companycam&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcompanycam.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "companycam": {
      "url": "https://companycam.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your CompanyCam credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/companycam/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **CompanyCam Personal Access Token** (Integrations → Access Tokens). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `companycam_get_current_user` | read | Get current user |
| `companycam_get_company` | read | Get company |
| `companycam_list_users` | read | List users |
| `companycam_list_customers` | read | List customers |
| `companycam_list_projects` | read | List projects |
| `companycam_search_projects` | read | Search projects |
| `companycam_get_project` | read | Get project |
| `companycam_get_project_customer` | read | Get project customer |
| `companycam_list_project_comments` | read | List project comments |
| `companycam_list_project_tasks` | read | List project tasks |
| `companycam_list_project_photos` | read | List project photos |
| `companycam_list_photos` | read | List photos |
| `companycam_get_photo` | read | Get photo |
| `companycam_get_time_entry_summary` | read | Get time entry summary |
| `companycam_add_project_comment` | **write** | Add project comment |
| `companycam_create_project_task` | **write** | Create project task |
| `companycam_usage_status` | meta | Usage status (free-tier meter) |
| `companycam_request_feature` | meta | Request a missing feature |
| `companycam_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `companycam_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/companycam/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `companycam_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `companycam_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `companycam_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
