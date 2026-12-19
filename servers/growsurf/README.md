# GrowSurf MCP by usefulapi

Use your [GrowSurf](https://growsurf.com) account from Claude, Cursor, or any MCP client. Read referral and affiliate campaigns, participants, leaderboards, referrals, rewards, commissions and payouts, and add or update a participant. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://growsurf.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://growsurf.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http growsurf https://growsurf.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=growsurf&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fgrowsurf.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "growsurf": {
      "url": "https://growsurf.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your GrowSurf credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/growsurf/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **GrowSurf REST API key** (Settings → API Keys; the read scopes, including team:read, are enough for reporting, and the team owner must verify their email). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `growsurf_get_team` | read | Get team |
| `growsurf_list_campaigns` | read | List campaigns |
| `growsurf_get_campaign` | read | Get campaign |
| `growsurf_list_reward_groups` | read | List reward groups |
| `growsurf_list_campaign_rewards` | read | List campaign rewards |
| `growsurf_list_webhooks` | read | List webhooks |
| `growsurf_get_campaign_analytics` | read | Get campaign analytics |
| `growsurf_list_participants` | read | List participants |
| `growsurf_get_participant` | read | Get participant |
| `growsurf_list_leaderboard` | read | List leaderboard |
| `growsurf_list_referrals` | read | List referrals |
| `growsurf_list_participant_activity_logs` | read | List participant activity |
| `growsurf_list_participant_rewards` | read | List participant rewards |
| `growsurf_list_commissions` | read | List commissions |
| `growsurf_list_payouts` | read | List payouts |
| `growsurf_list_affiliate_applications` | read | List affiliate applications |
| `growsurf_create_participant` | **write** | Add participant |
| `growsurf_update_participant` | **write** | Update participant |
| `growsurf_usage_status` | meta | Usage status (free-tier meter) |
| `growsurf_request_feature` | meta | Request a missing feature |
| `growsurf_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `growsurf_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/growsurf/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `growsurf_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `growsurf_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `growsurf_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
