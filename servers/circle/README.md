# Circle MCP by usefulapi

Use your [Circle](https://circle.so) account from Claude, Cursor, or any MCP client. Read spaces, posts, members and events, and create posts and comments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://circle.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://circle.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http circle https://circle.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=circle&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcircle.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "circle": {
      "url": "https://circle.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Circle credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/circle/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Circle Admin API token** (Circle → Settings → Developers → API tokens; choose Admin V1 or V2). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `circle_get_community` | read | Get community |
| `circle_list_spaces` | read | List spaces |
| `circle_get_space` | read | Get space |
| `circle_list_space_members` | read | List space members |
| `circle_list_space_groups` | read | List space groups |
| `circle_list_posts` | read | List posts |
| `circle_get_post` | read | Get post |
| `circle_create_post` | **write** | Create post |
| `circle_list_comments` | read | List comments |
| `circle_get_comment` | read | Get comment |
| `circle_create_comment` | **write** | Create comment |
| `circle_list_members` | read | List members |
| `circle_get_member` | read | Get member |
| `circle_search_member` | read | Search member by email |
| `circle_list_member_tags` | read | List member tags |
| `circle_list_access_groups` | read | List access groups |
| `circle_list_events` | read | List events |
| `circle_get_event` | read | Get event |
| `circle_list_topics` | read | List topics |
| `circle_list_workflows` | read | List workflows |
| `circle_list_course_lessons` | read | List course lessons |
| `circle_usage_status` | meta | Usage status (free-tier meter) |
| `circle_request_feature` | meta | Request a missing feature |
| `circle_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `circle_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/circle/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `circle_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `circle_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `circle_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
