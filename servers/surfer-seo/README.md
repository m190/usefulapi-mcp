# Surfer SEO MCP by usefulapi

Use your [Surfer SEO](https://surferseo.com) account from Claude, Cursor, or any MCP client. Read Content Editors, SEO guidelines and scores, and create or update articles. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://surfer-seo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://surfer-seo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http surfer-seo https://surfer-seo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=surfer-seo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsurfer-seo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "surfer-seo": {
      "url": "https://surfer-seo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Surfer SEO credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/surfer-seo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Surfer API key** (Surfer → Settings → API, or ask Surfer support for it; only the account owner can use it, and the account needs the Peace of Mind or Enterprise plan). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `surfer_list_workspaces` | read | List workspaces |
| `surfer_list_content_editors` | read | List Content Editors |
| `surfer_get_content_editor` | read | Get a Content Editor |
| `surfer_get_content` | read | Get Content Editor text |
| `surfer_get_seo_guidelines` | read | Get SEO guidelines |
| `surfer_get_seo_score` | read | Get SEO score |
| `surfer_get_seo_terms` | read | Get SEO terms |
| `surfer_get_seo_structure` | read | Get SEO structure |
| `surfer_get_seo_topics_and_questions` | read | Get topics and questions |
| `surfer_get_seo_competitors` | read | Get SEO competitors |
| `surfer_get_ai_search_guidelines` | read | Get AI Search guidelines |
| `surfer_get_ai_search_score` | read | Get AI Search score |
| `surfer_get_ai_search_facts` | read | Get AI Search facts |
| `surfer_get_outline` | read | Get outline |
| `surfer_list_ai_articles` | read | List AI articles |
| `surfer_get_ai_article` | read | Get an AI article |
| `surfer_get_auto_optimize_job` | read | Get an Auto-Optimize job |
| `surfer_list_content_templates` | read | List custom content templates |
| `surfer_list_custom_voices` | read | List custom voices |
| `surfer_list_surfer_content_templates` | read | List Surfer content templates |
| `surfer_list_locations` | read | List supported locations |
| `surfer_create_content_editor` | **write** | Create a Content Editor |
| `surfer_update_content` | **write** | Replace Content Editor text |
| `surfer_customize_content_editor` | **write** | Customize a Content Editor |
| `surfer_start_auto_optimize` | **write** | Start Auto-Optimize |
| `surfer_create_ai_article` | **write** | Generate an AI article |
| `surfer_usage_status` | meta | Usage status (free-tier meter) |
| `surfer_request_feature` | meta | Request a missing feature |
| `surfer_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `surfer_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/surfer-seo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `surfer_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `surfer_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `surfer_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
