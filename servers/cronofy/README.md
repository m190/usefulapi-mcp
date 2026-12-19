# Cronofy MCP by usefulapi

Read your calendars, events and free/busy, and create or delete events, from Claude, Cursor, or any MCP client. Hosted, no local install — connect with your Cronofy access token.

**Live endpoint:** `https://cronofy.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/cronofy

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://cronofy.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http cronofy https://cronofy.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=cronofy&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcronofy.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "cronofy": {
      "url": "https://cronofy.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Cronofy credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/cronofy/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your Cronofy access token. It's validated, stored per-user, and scoped to you.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `cronofy_get_account` | read | Get account |
| `cronofy_get_userinfo` | read | Get userinfo |
| `cronofy_list_calendars` | read | List calendars |
| `cronofy_list_profiles` | read | List profiles |
| `cronofy_read_events` | read | Read events |
| `cronofy_get_free_busy` | read | Get free/busy |
| `cronofy_upsert_event` | **write** | Create or update event |
| `cronofy_delete_event` | **write** | Delete event |
| `cronofy_usage_status` | meta | Usage status (free-tier meter) |
| `cronofy_request_feature` | meta | Request a missing feature |
| `cronofy_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `cronofy_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/cronofy/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `cronofy_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `cronofy_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `cronofy_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
