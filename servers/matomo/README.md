# Matomo MCP by usefulapi

Use your [Matomo](https://matomo.org) account from Claude,
Cursor, or any MCP client. Read visits, pages, traffic sources, countries, devices, goals and live counts of your websites. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://matomo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://matomo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http matomo https://matomo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=matomo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmatomo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "matomo": {
      "url": "https://matomo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Matomo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/matomo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Matomo address** (for example yourname.matomo.cloud) and a **Token (token_auth)** (Administration → Personal → Security in Matomo). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `matomo_list_sites` | read | List websites |
| `matomo_get_site` | read | Get website settings |
| `matomo_get_visits_summary` | read | Visits summary |
| `matomo_get_top_pages` | read | Top pages |
| `matomo_get_entry_pages` | read | Entry pages |
| `matomo_get_exit_pages` | read | Exit pages |
| `matomo_get_site_search_keywords` | read | Site search keywords |
| `matomo_get_referrer_types` | read | Traffic sources |
| `matomo_get_referring_websites` | read | Referring websites |
| `matomo_get_search_engines` | read | Search engines |
| `matomo_get_search_keywords` | read | Search keywords |
| `matomo_get_campaigns` | read | Campaigns |
| `matomo_get_countries` | read | Visitor countries |
| `matomo_get_device_types` | read | Device types |
| `matomo_get_browsers` | read | Browsers |
| `matomo_list_goals` | read | List goals |
| `matomo_get_goal_report` | read | Goal conversions |
| `matomo_get_live_counts` | read | Live visit counts |
| `matomo_usage_status` | meta | Usage status (free-tier meter) |
| `matomo_request_feature` | meta | Request a missing feature |
| `matomo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `matomo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/matomo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `matomo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `matomo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `matomo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
