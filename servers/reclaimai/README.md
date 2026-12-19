# Reclaim.ai MCP by usefulapi

Use your [Reclaim.ai](https://reclaim.ai) account from Claude, Cursor, or any MCP client — read tasks, habits, events and scheduling links, and create or update tasks and habits. Hosted,
no local install: connect with your own credentials.

**Live endpoint:** `https://reclaimai.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://reclaimai.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http reclaimai https://reclaimai.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=reclaimai&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Freclaimai.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "reclaimai": {
      "url": "https://reclaimai.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Reclaim.ai credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/reclaimai/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Reclaim.ai API key** (Settings → Developer Settings). It is validated, stored per-user, and scoped to you — no
keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `reclaim_get_current_user` | read | Get current user |
| `reclaim_list_tasks` | read | List tasks |
| `reclaim_get_task` | read | Get task |
| `reclaim_list_habits` | read | List habits |
| `reclaim_get_habit` | read | Get habit |
| `reclaim_list_events` | read | List events |
| `reclaim_create_task` | **write** | Create task |
| `reclaim_update_task` | **write** | Update task |
| `reclaim_mark_task_complete` | **write** | Mark task complete |
| `reclaim_mark_task_incomplete` | **write** | Mark task incomplete |
| `reclaim_start_task` | **write** | Start task |
| `reclaim_stop_task` | **write** | Stop task |
| `reclaim_add_time` | **write** | Add time to task |
| `reclaim_log_work` | **write** | Log work on task |
| `reclaim_delete_task` | **write** | Delete task |
| `reclaimai_usage_status` | meta | Usage status (free-tier meter) |
| `reclaimai_request_feature` | meta | Request a missing feature |
| `reclaimai_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `reclaimai_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/reclaimai/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `reclaimai_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `reclaimai_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `reclaimai_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
