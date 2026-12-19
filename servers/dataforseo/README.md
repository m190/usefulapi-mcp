# DataForSEO MCP by usefulapi

Use your [DataForSEO](https://dataforseo.com) account from Claude, Cursor, or any MCP client. Read keyword volume, Google results, domain rankings, competitors, backlinks and page audits for SEO research. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://dataforseo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://dataforseo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http dataforseo https://dataforseo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=dataforseo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdataforseo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "dataforseo": {
      "url": "https://dataforseo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your DataForSEO credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/dataforseo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **DataForSEO API login** and **API password** (DataForSEO → API Access, app.dataforseo.com/api-access). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `dataforseo_account_info` | read | Account info |
| `dataforseo_google_locations` | read | Google locations |
| `dataforseo_google_languages` | read | Google languages |
| `dataforseo_serp_google_organic` | read | Google organic results |
| `dataforseo_serp_google_maps` | read | Google Maps results |
| `dataforseo_keyword_search_volume` | read | Keyword search volume |
| `dataforseo_keyword_difficulty` | read | Keyword difficulty |
| `dataforseo_keyword_suggestions` | read | Keyword suggestions |
| `dataforseo_related_keywords` | read | Related keywords |
| `dataforseo_keywords_for_site` | read | Keywords for a site |
| `dataforseo_domain_rank_overview` | read | Domain rank overview |
| `dataforseo_ranked_keywords` | read | Ranked keywords |
| `dataforseo_competitors_domain` | read | Competing domains |
| `dataforseo_backlinks_summary` | read | Backlink summary |
| `dataforseo_backlinks_referring_domains` | read | Referring domains |
| `dataforseo_backlinks_list` | read | Backlinks list |
| `dataforseo_on_page_instant_pages` | read | Page audit (instant) |
| `dataforseo_usage_status` | meta | Usage status (free-tier meter) |
| `dataforseo_request_feature` | meta | Request a missing feature |
| `dataforseo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `dataforseo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/dataforseo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `dataforseo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `dataforseo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `dataforseo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
