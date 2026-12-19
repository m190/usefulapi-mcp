# Limble CMMS MCP by usefulapi

Use your [Limble CMMS](https://limble.com) account from Claude, Cursor, or any MCP client. Read work orders, preventive maintenance, assets, parts and labor, and add tasks, comments and work requests. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://limble.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://limble.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http limble https://limble.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=limble&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Flimble.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "limble": {
      "url": "https://limble.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Limble CMMS credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/limble/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **Limble Client ID**, **Client Secret** and your account **region** (a Super Administrator creates the keys in Limble → Settings → Configuration → API Settings). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `limble_get_account` | read | Get account |
| `limble_list_locations` | read | List locations |
| `limble_list_assets` | read | List assets |
| `limble_list_asset_logs` | read | List asset logs |
| `limble_list_parts` | read | List parts |
| `limble_list_part_usage` | read | List part usage |
| `limble_list_vendors` | read | List vendors |
| `limble_list_users` | read | List users |
| `limble_list_tasks` | read | List tasks |
| `limble_list_task_comments` | read | List task comments |
| `limble_list_task_instructions` | read | List task instructions |
| `limble_list_task_labor` | read | List task labor |
| `limble_list_task_parts` | read | List parts attached to tasks |
| `limble_get_pm_template` | read | Get PM template |
| `limble_list_pm_occurrences` | read | List upcoming PM occurrences |
| `limble_list_work_requests` | read | List work request submissions |
| `limble_create_task` | **write** | Create a task |
| `limble_add_task_comment` | **write** | Add a task comment |
| `limble_create_work_request` | **write** | Submit a work request |
| `limble_usage_status` | meta | Usage status (free-tier meter) |
| `limble_request_feature` | meta | Request a missing feature |
| `limble_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `limble_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/limble/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `limble_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `limble_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `limble_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
