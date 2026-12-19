# Rebrandly MCP by usefulapi

Use your [Rebrandly](https://www.rebrandly.com) account from Claude, Cursor, or any MCP client. Read and create branded short links, and update where they point. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://rebrandly.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://rebrandly.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http rebrandly https://rebrandly.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=rebrandly&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frebrandly.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "rebrandly": {
      "url": "https://rebrandly.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Rebrandly credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/rebrandly/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Rebrandly API key** (Settings → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `rebrandly_get_account` | read | Get account |
| `rebrandly_list_workspaces` | read | List workspaces |
| `rebrandly_list_domains` | read | List domains |
| `rebrandly_list_tags` | read | List tags |
| `rebrandly_list_links` | read | List links |
| `rebrandly_search_links` | read | Search links |
| `rebrandly_count_links` | read | Count links |
| `rebrandly_get_link` | read | Get link |
| `rebrandly_list_link_tags` | read | List link tags |
| `rebrandly_create_link` | **write** | Create link |
| `rebrandly_update_link` | **write** | Update link |
| `rebrandly_usage_status` | meta | Usage status (free-tier meter) |
| `rebrandly_request_feature` | meta | Request a missing feature |
| `rebrandly_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `rebrandly_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/rebrandly/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `rebrandly_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `rebrandly_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `rebrandly_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
