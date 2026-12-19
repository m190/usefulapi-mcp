# Birdeye MCP by usefulapi

Use your [Birdeye](https://birdeye.com) account from Claude, Cursor, or any MCP client. It reads reviews, ratings, replies, tags and reports, and posts public replies to reviews. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://birdeye.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://birdeye.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http birdeye https://birdeye.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=birdeye&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbirdeye.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "birdeye": {
      "url": "https://birdeye.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Birdeye credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/birdeye/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Birdeye API key** (Birdeye dashboard, Security tab) and your numeric **business number** (the id of the location you manage). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `birdeye_get_business` | read | Get business profile |
| `birdeye_get_reviews` | read | List reviews |
| `birdeye_get_review_summary` | read | Review summary by source |
| `birdeye_get_review_responses` | read | List review responses |
| `birdeye_get_review_tags` | read | List review tags |
| `birdeye_get_dashboard` | read | Get dashboard overview |
| `birdeye_get_review_rating_over_time` | read | Review volume and rating over time |
| `birdeye_count_reviews_by_rating` | read | Review count by star rating |
| `birdeye_reply_to_review` | **write** | Reply to a review |
| `birdeye_usage_status` | meta | Usage status (free-tier meter) |
| `birdeye_request_feature` | meta | Request a missing feature |
| `birdeye_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `birdeye_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/birdeye/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `birdeye_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `birdeye_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `birdeye_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
