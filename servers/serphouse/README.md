# SERPHouse MCP by usefulapi

Use your [SERPHouse](https://www.serphouse.com) account from Claude, Cursor, or any MCP client. Run live Google, Bing and Yahoo searches, look up locations and check account credits. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://serphouse.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://serphouse.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http serphouse https://serphouse.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=serphouse&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fserphouse.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "serphouse": {
      "url": "https://serphouse.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your SERPHouse credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/serphouse/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **SERPHouse API key** (from the SERPHouse dashboard, after you confirm your email). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `serphouse_account_info` | read | Account info |
| `serphouse_domain_list` | read | Supported domains |
| `serphouse_language_list` | read | Language codes |
| `serphouse_location_search` | read | Search locations |
| `serphouse_google_web` | read | Google web search |
| `serphouse_google_news` | read | Google news search |
| `serphouse_google_image` | read | Google image search |
| `serphouse_google_shop` | read | Google shopping search |
| `serphouse_google_local` | read | Google local search |
| `serphouse_google_jobs` | read | Google jobs search |
| `serphouse_google_videos` | read | Google video search |
| `serphouse_google_short_videos` | read | Google short videos search |
| `serphouse_google_forums` | read | Google forums search |
| `serphouse_serp_google_advanced` | read | Google advanced SERP |
| `serphouse_google_autocomplete` | read | Google autocomplete |
| `serphouse_bing_web` | read | Bing web search |
| `serphouse_bing_news` | read | Bing news search |
| `serphouse_bing_image` | read | Bing image search |
| `serphouse_yahoo_web` | read | Yahoo web search |
| `serphouse_yahoo_news` | read | Yahoo news search |
| `serphouse_yahoo_image` | read | Yahoo image search |
| `serphouse_usage_status` | meta | Usage status (free-tier meter) |
| `serphouse_request_feature` | meta | Request a missing feature |
| `serphouse_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `serphouse_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/serphouse/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `serphouse_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `serphouse_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `serphouse_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
