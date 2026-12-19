# Document360 MCP by usefulapi

Use your [Document360](https://document360.com) account from Claude, Cursor, or any MCP client. Read projects, workspaces, categories and articles, search the knowledge base, and create, edit or publish articles. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://document360.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://document360.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http document360 https://document360.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=document360&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdocument360.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "document360": {
      "url": "https://document360.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Document360 credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/document360/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Region** your knowledge base is hosted in (Europe, United States or Canada) and a **Document360 v3 API key**, created in Document360 under **Settings → Knowledge base portal → API keys**. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `document360_list_projects` | read | List projects |
| `document360_list_workspaces` | read | List workspaces |
| `document360_list_categories` | read | List categories |
| `document360_get_category` | read | Get a category |
| `document360_list_articles` | read | List articles |
| `document360_get_article` | read | Get an article |
| `document360_search_articles` | read | Search articles |
| `document360_create_article` | **write** | Create an article |
| `document360_update_article` | **write** | Update an article |
| `document360_publish_article` | **write** | Publish an article |
| `document360_usage_status` | meta | Usage status (free-tier meter) |
| `document360_request_feature` | meta | Request a missing feature |
| `document360_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `document360_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/document360/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `document360_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `document360_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `document360_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
