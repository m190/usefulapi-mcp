# Seobility MCP by usefulapi

Use your [Seobility](https://www.seobility.net) account from Claude, Cursor, or any MCP client. Read Website Audit problems, keyword rankings, backlinks and competitors. Run live SEO checks on individual URLs. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://seobility.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://seobility.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http seobility https://seobility.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=seobility&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fseobility.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "seobility": {
      "url": "https://seobility.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Seobility credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/seobility/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Seobility MCP access token** (Seobility → Account Settings → MCP). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `seobility_user_info` | read | Account info and limits |
| `seobility_get_credits` | read | MCP credit balance |
| `seobility_list_projects` | read | List projects |
| `seobility_list_crawls` | read | List Website Audit crawls |
| `seobility_get_crawler_settings` | read | Crawler settings |
| `seobility_get_health_status` | read | Uptime health status |
| `seobility_get_site_audit_overview` | read | Website Audit overview |
| `seobility_get_site_audit_problems` | read | Website Audit problems |
| `seobility_get_report` | read | Website Audit report rows |
| `seobility_get_report_meta` | read | Website Audit report metadata |
| `seobility_get_page_analysis` | read | Analyze one crawled page |
| `seobility_list_keywords` | read | List tracked keywords |
| `seobility_get_keyword_count` | read | Count tracked keywords |
| `seobility_get_keyword_rankings` | read | Keyword ranking snapshot |
| `seobility_get_keyword_overview` | read | Keyword overview |
| `seobility_get_keyword_ranked_pages` | read | Pages ranking for a keyword |
| `seobility_get_rankings_overview` | read | Rankings overview |
| `seobility_get_rankings_winners_and_losers` | read | Ranking winners and losers |
| `seobility_get_backlinks_overview` | read | Backlink overview |
| `seobility_get_backlinks_new` | read | New backlinks |
| `seobility_get_backlinks_lost` | read | Lost backlinks |
| `seobility_list_competitors` | read | List competitors |
| `seobility_seo_check` | read | Live SEO check of one URL |
| `seobility_tfidf_check` | read | Live TF-IDF content check |
| `seobility_backlink_check` | read | Live backlink check of one URL |
| `seobility_usage_status` | meta | Usage status (free-tier meter) |
| `seobility_request_feature` | meta | Request a missing feature |
| `seobility_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `seobility_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/seobility/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `seobility_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `seobility_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `seobility_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
