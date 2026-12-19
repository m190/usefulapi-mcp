# Podigee MCP by usefulapi

Use your [Podigee](https://www.podigee.com) account from Claude, Cursor, or any MCP client. Read podcasts, episodes, analytics and contributors, and create or update episodes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://podigee.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://podigee.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http podigee https://podigee.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=podigee&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpodigee.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "podigee": {
      "url": "https://podigee.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Podigee credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/podigee/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **Podigee API key** (Podigee → My account → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `podigee_get_account` | read | Get account |
| `podigee_list_podcasts` | read | List podcasts |
| `podigee_get_podcast` | read | Get podcast |
| `podigee_get_podcast_overview` | read | Get podcast overview |
| `podigee_get_podcast_analytics` | read | Get podcast analytics |
| `podigee_list_podcast_episode_analytics` | read | List episode analytics for a podcast |
| `podigee_list_analytics_sources` | read | List analytics sources |
| `podigee_list_episodes` | read | List episodes |
| `podigee_get_episode` | read | Get episode |
| `podigee_get_episode_analytics` | read | Get episode analytics |
| `podigee_create_episode` | **write** | Create episode |
| `podigee_update_episode` | **write** | Update episode |
| `podigee_list_contributors` | read | List contributors |
| `podigee_list_text_snippets` | read | List text snippets |
| `podigee_get_production` | read | Get production |
| `podigee_usage_status` | meta | Usage status (free-tier meter) |
| `podigee_request_feature` | meta | Request a missing feature |
| `podigee_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `podigee_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/podigee/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `podigee_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `podigee_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `podigee_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
