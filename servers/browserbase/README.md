# Browserbase MCP by usefulapi

Use your [Browserbase](https://www.browserbase.com) account from Claude, Cursor, or any MCP client. Check browser sessions and usage, start and release cloud browsers, fetch web pages and run web searches. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://browserbase.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://browserbase.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http browserbase https://browserbase.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=browserbase&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbrowserbase.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "browserbase": {
      "url": "https://browserbase.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Browserbase credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/browserbase/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Browserbase API key** (Settings in the Browserbase dashboard). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `browserbase_list_projects` | read | List projects |
| `browserbase_get_project_usage` | read | Get project usage |
| `browserbase_list_sessions` | read | List sessions |
| `browserbase_get_session` | read | Get a session |
| `browserbase_create_session` | **write** | Create a session |
| `browserbase_release_session` | **write** | Release a session |
| `browserbase_fetch_page` | read | Fetch a page |
| `browserbase_web_search` | read | Search the web |
| `browserbase_usage_status` | meta | Usage status (free-tier meter) |
| `browserbase_request_feature` | meta | Request a missing feature |
| `browserbase_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `browserbase_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/browserbase/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `browserbase_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `browserbase_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `browserbase_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
