# Publer MCP by usefulapi

Use your [Publer](https://publer.com) account from Claude, Cursor, or any MCP client. Read posts, accounts, media and analytics, and schedule posts or save drafts in a workspace. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://publer.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://publer.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http publer https://publer.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=publer&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpubler.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "publer": {
      "url": "https://publer.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Publer credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/publer/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Publer API key** (Settings → API & Webhooks → API Key; Business or Enterprise plan; scopes for workspaces, accounts, posts, media and analytics) and an optional **workspace id** (leave it blank if the key reaches one workspace). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `publer_get_current_user` | read | Get the current user |
| `publer_list_workspaces` | read | List workspaces |
| `publer_get_workspace` | read | Get a workspace |
| `publer_list_accounts` | read | List social accounts |
| `publer_get_account` | read | Get a social account |
| `publer_list_posts` | read | List posts |
| `publer_get_post` | read | Get a post |
| `publer_get_job_status` | read | Get a job status |
| `publer_list_labels` | read | List labels |
| `publer_list_media` | read | List media |
| `publer_get_media` | read | Get a media item |
| `publer_list_media_folders` | read | List media folders |
| `publer_list_analytics_charts` | read | List analytics charts |
| `publer_get_analytics_chart_data` | read | Get analytics chart data |
| `publer_get_post_insights` | read | Get post insights |
| `publer_get_best_times` | read | Get best times to post |
| `publer_get_hashtag_insights` | read | Get hashtag insights |
| `publer_get_member_analytics` | read | Get team member analytics |
| `publer_list_competitors` | read | List competitors |
| `publer_schedule_posts` | **write** | Schedule posts |
| `publer_usage_status` | meta | Usage status (free-tier meter) |
| `publer_request_feature` | meta | Request a missing feature |
| `publer_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `publer_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/publer/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `publer_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `publer_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `publer_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
