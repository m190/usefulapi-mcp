# Beekeeper MCP by usefulapi

Use your [Beekeeper](https://www.beekeeper.io) account from Claude, Cursor, or any MCP client. It reads streams, posts, comments, users, groups and org units, and it can publish posts and comments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://beekeeper.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://beekeeper.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http beekeeper https://beekeeper.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=beekeeper&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbeekeeper.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "beekeeper": {
      "url": "https://beekeeper.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Beekeeper credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/beekeeper/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Beekeeper API access token** (from your Beekeeper admin dashboard). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `beekeeper_get_status` | read | Get my status |
| `beekeeper_list_users` | read | List users |
| `beekeeper_get_user` | read | Get a user |
| `beekeeper_find_user_by_email` | read | Find a user by email |
| `beekeeper_list_user_streams` | read | List a user's streams |
| `beekeeper_list_streams` | read | List streams |
| `beekeeper_get_stream` | read | Get a stream |
| `beekeeper_list_stream_posts` | read | List posts in a stream |
| `beekeeper_list_posts` | read | List posts |
| `beekeeper_get_post` | read | Get a post |
| `beekeeper_list_post_comments` | read | List post comments |
| `beekeeper_list_groups` | read | List groups |
| `beekeeper_list_group_members` | read | List group members |
| `beekeeper_list_org_units` | read | List org units |
| `beekeeper_list_org_unit_members` | read | List org unit members |
| `beekeeper_create_post` | **write** | Create a post |
| `beekeeper_create_comment` | **write** | Comment on a post |
| `beekeeper_usage_status` | meta | Usage status (free-tier meter) |
| `beekeeper_request_feature` | meta | Request a missing feature |
| `beekeeper_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `beekeeper_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/beekeeper/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `beekeeper_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `beekeeper_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `beekeeper_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
