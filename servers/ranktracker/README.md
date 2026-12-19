# Ranktracker MCP by usefulapi

Use your [Ranktracker](https://www.ranktracker.com) account from Claude, Cursor, or any MCP client. Read tracked domains, keywords, rankings, competitors, share of voice and SERP data. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://ranktracker.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://ranktracker.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http ranktracker https://ranktracker.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=ranktracker&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Franktracker.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "ranktracker": {
      "url": "https://ranktracker.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Ranktracker credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/ranktracker/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Ranktracker API key** (starts with `tkn_usr_`; Ranktracker → Account → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `ranktracker_get_usage` | read | Get plan usage and API access |
| `ranktracker_list_domains` | read | List tracked domains |
| `ranktracker_get_domain` | read | Get a tracked domain |
| `ranktracker_list_keywords` | read | List tracked keywords |
| `ranktracker_get_keyword` | read | Get a tracked keyword |
| `ranktracker_get_keyword_serp` | read | Get the search results for a keyword |
| `ranktracker_list_competitors` | read | List competitors |
| `ranktracker_get_domain_history` | read | Get ranking history for a domain |
| `ranktracker_get_share_of_voice` | read | Get share of voice for a domain |
| `ranktracker_list_tags` | read | List tags |
| `ranktracker_list_locations` | read | Find location codes |
| `ranktracker_list_languages` | read | List languages |
| `ranktracker_usage_status` | meta | Usage status (free-tier meter) |
| `ranktracker_request_feature` | meta | Request a missing feature |
| `ranktracker_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `ranktracker_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/ranktracker/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `ranktracker_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `ranktracker_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `ranktracker_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
