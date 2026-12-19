# Helpjuice MCP by usefulapi

Use your [Helpjuice](https://helpjuice.com) account from Claude, Cursor, or any MCP client. Search and read articles, categories, users, groups and the activity log, and create or update articles. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://helpjuice.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://helpjuice.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http helpjuice https://helpjuice.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=helpjuice&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhelpjuice.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "helpjuice": {
      "url": "https://helpjuice.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Helpjuice credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/helpjuice/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Helpjuice account subdomain** (the acme part of acme.helpjuice.com) and an **API key** (Settings → API Credentials). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `helpjuice_search_articles` | read | Search articles |
| `helpjuice_list_articles` | read | List articles |
| `helpjuice_get_article` | read | Get an article |
| `helpjuice_list_categories` | read | List categories |
| `helpjuice_get_category` | read | Get a category |
| `helpjuice_list_users` | read | List users |
| `helpjuice_get_user` | read | Get a user |
| `helpjuice_list_groups` | read | List groups |
| `helpjuice_list_group_users` | read | List group members |
| `helpjuice_list_activities` | read | List activity |
| `helpjuice_get_account_settings` | read | Get account settings |
| `helpjuice_create_article` | **write** | Create an article |
| `helpjuice_update_article` | **write** | Update an article |
| `helpjuice_usage_status` | meta | Usage status (free-tier meter) |
| `helpjuice_request_feature` | meta | Request a missing feature |
| `helpjuice_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `helpjuice_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/helpjuice/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `helpjuice_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `helpjuice_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `helpjuice_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
