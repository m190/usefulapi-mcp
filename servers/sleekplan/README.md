# Sleekplan MCP by usefulapi

Use your [Sleekplan](https://sleekplan.com) account from Claude, Cursor, or any MCP client. Read feedback posts, votes, comments, changelog updates, satisfaction and NPS responses, and create posts, comments, votes and drafts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sleekplan.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sleekplan.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sleekplan https://sleekplan.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sleekplan&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsleekplan.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sleekplan": {
      "url": "https://sleekplan.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Sleekplan credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sleekplan/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Sleekplan API key** (Settings → Developer). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sleekplan_list_posts` | read | List feedback posts |
| `sleekplan_get_post` | read | Get a feedback post |
| `sleekplan_list_post_comments` | read | List comments on a post |
| `sleekplan_list_post_votes` | read | List votes on a post |
| `sleekplan_get_post_meta` | read | Get post metadata |
| `sleekplan_list_users` | read | List end-users |
| `sleekplan_get_user` | read | Get an end-user |
| `sleekplan_get_user_notifications_count` | read | Get unread notification count |
| `sleekplan_list_updates` | read | List changelog updates |
| `sleekplan_get_update` | read | Get a changelog update |
| `sleekplan_list_update_satisfaction` | read | List satisfaction responses for an update |
| `sleekplan_list_satisfaction` | read | List satisfaction responses |
| `sleekplan_list_nps_responses` | read | List NPS responses |
| `sleekplan_create_post` | **write** | Create a feedback post |
| `sleekplan_update_post` | **write** | Update a feedback post |
| `sleekplan_create_comment` | **write** | Comment on a feedback post |
| `sleekplan_set_vote` | **write** | Set a vote on a feedback post |
| `sleekplan_create_update` | **write** | Create a changelog update |
| `sleekplan_usage_status` | meta | Usage status (free-tier meter) |
| `sleekplan_request_feature` | meta | Request a missing feature |
| `sleekplan_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sleekplan_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sleekplan/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sleekplan_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sleekplan_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sleekplan_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
