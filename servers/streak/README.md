# Streak MCP by usefulapi

Use your [Streak](https://www.streak.com) account from Claude, Cursor, or any MCP client. Read pipelines, boxes, timelines, tasks and contacts, and create or update boxes and tasks, and add comments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://streak.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://streak.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http streak https://streak.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=streak&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fstreak.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "streak": {
      "url": "https://streak.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Streak credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/streak/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Streak API key** (in Gmail: Streak sidebar → Integrations → Streak API → Create New Key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `streak_get_current_user` | read | Get current user |
| `streak_list_pipelines` | read | List pipelines |
| `streak_get_pipeline` | read | Get a pipeline |
| `streak_list_stages` | read | List stages |
| `streak_list_fields` | read | List fields |
| `streak_list_boxes` | read | List boxes in a pipeline |
| `streak_get_box` | read | Get a box |
| `streak_search` | read | Search boxes, contacts and organizations |
| `streak_get_box_timeline` | read | Get a box timeline |
| `streak_list_box_comments` | read | List box comments |
| `streak_list_box_threads` | read | List email threads in a box |
| `streak_list_box_tasks` | read | List tasks in a box |
| `streak_get_contact` | read | Get a contact |
| `streak_create_box` | **write** | Create a box |
| `streak_update_box` | **write** | Update a box |
| `streak_set_box_field` | **write** | Set a box field value |
| `streak_create_box_comment` | **write** | Add a comment to a box |
| `streak_create_box_task` | **write** | Create a task on a box |
| `streak_update_task` | **write** | Update a task |
| `streak_usage_status` | meta | Usage status (free-tier meter) |
| `streak_request_feature` | meta | Request a missing feature |
| `streak_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `streak_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/streak/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `streak_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `streak_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `streak_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
