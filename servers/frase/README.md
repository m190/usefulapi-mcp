# Frase MCP by usefulapi

Use your [Frase](https://frase.io) account from Claude, Cursor, or any MCP client. Read sites, content, briefs, audits, opportunities and search data, and start research or audits. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://frase.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://frase.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http frase https://frase.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=frase&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffrase.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "frase": {
      "url": "https://frase.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Frase credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/frase/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Frase API key** (Settings → API in Frase; it starts with sk_live_ or sk_test_). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `frase_get_account` | read | Get account |
| `frase_get_usage` | read | Get usage and quota |
| `frase_list_sites` | read | List sites |
| `frase_site_health` | read | Get site health |
| `frase_list_content` | read | List content |
| `frase_get_content` | read | Get content |
| `frase_list_briefs` | read | List briefs |
| `frase_get_brief` | read | Get brief |
| `frase_list_research` | read | List research |
| `frase_get_research` | read | Get research |
| `frase_start_research` | **write** | Start research |
| `frase_list_audits` | read | List audits |
| `frase_get_audit` | read | Get audit |
| `frase_start_audit` | **write** | Start audit |
| `frase_list_opportunities` | read | List opportunities |
| `frase_get_opportunity` | read | Get opportunity |
| `frase_list_clusters` | read | List topic clusters |
| `frase_list_cms_posts` | read | List CMS posts |
| `frase_get_cms_post` | read | Get CMS post |
| `frase_get_search_queries` | read | Get Search Console queries |
| `frase_get_ai_visibility` | read | Get AI visibility |
| `frase_usage_status` | meta | Usage status (free-tier meter) |
| `frase_request_feature` | meta | Request a missing feature |
| `frase_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `frase_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/frase/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `frase_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `frase_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `frase_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
