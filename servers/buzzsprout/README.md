# Buzzsprout MCP by usefulapi

Use your [Buzzsprout](https://www.buzzsprout.com) account from Claude, Cursor, or any MCP client. Read podcasts, episodes, downloads and team access, and create or update episodes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://buzzsprout.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://buzzsprout.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http buzzsprout https://buzzsprout.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=buzzsprout&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbuzzsprout.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "buzzsprout": {
      "url": "https://buzzsprout.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Buzzsprout credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/buzzsprout/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **Buzzsprout API token** (Buzzsprout → Profile → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `buzzsprout_list_podcasts` | read | List podcasts |
| `buzzsprout_get_podcast` | read | Get a podcast |
| `buzzsprout_list_episodes` | read | List episodes |
| `buzzsprout_get_episode` | read | Get an episode |
| `buzzsprout_list_podcast_downloads` | read | Downloads by episode for one day |
| `buzzsprout_get_episode_downloads` | read | Download details for one episode and day |
| `buzzsprout_list_team` | read | List team members |
| `buzzsprout_create_episode` | **write** | Create an episode |
| `buzzsprout_update_episode` | **write** | Update an episode |
| `buzzsprout_usage_status` | meta | Usage status (free-tier meter) |
| `buzzsprout_request_feature` | meta | Request a missing feature |
| `buzzsprout_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `buzzsprout_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/buzzsprout/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `buzzsprout_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `buzzsprout_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `buzzsprout_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
