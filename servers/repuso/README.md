# Repuso MCP by usefulapi

Use your [Repuso](https://repuso.com) account from Claude, Cursor, or any MCP client. Read review profiles, ratings, reviews and AI summaries, and set review status. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://repuso.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://repuso.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http repuso https://repuso.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=repuso&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frepuso.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "repuso": {
      "url": "https://repuso.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Repuso credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/repuso/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Repuso API key** (Integrations → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `repuso_get_account` | read | Get account |
| `repuso_list_properties` | read | List properties |
| `repuso_list_profiles` | read | List profiles |
| `repuso_get_profile` | read | Get profile |
| `repuso_get_profile_rating_history` | read | Get profile rating history |
| `repuso_get_profile_ai_summary` | read | Get AI review summary |
| `repuso_get_profile_ai_insights` | read | Get AI insights |
| `repuso_list_reviews` | read | List reviews |
| `repuso_get_review` | read | Get review |
| `repuso_set_review_status` | **write** | Set review status |
| `repuso_get_ratings_summary` | read | Get ratings summary |
| `repuso_get_average_rating` | read | Get average rating over time |
| `repuso_get_rating_distribution` | read | Get rating distribution |
| `repuso_get_reviews_over_time` | read | Get reviews over time |
| `repuso_list_invite_requests` | read | List review invitations |
| `repuso_get_invite_request` | read | Get review invitation |
| `repuso_refresh_profile` | **write** | Refresh profile |
| `repuso_usage_status` | meta | Usage status (free-tier meter) |
| `repuso_request_feature` | meta | Request a missing feature |
| `repuso_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `repuso_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/repuso/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `repuso_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `repuso_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `repuso_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
