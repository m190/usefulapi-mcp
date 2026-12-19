# Wialon MCP by usefulapi

Use your [Wialon](https://wialon.com) account from Claude, Cursor, or any MCP client. Read tracked units, unit groups, resources, last known locations and data messages, read-only. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://wialon.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://wialon.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http wialon https://wialon.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=wialon&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwialon.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "wialon": {
      "url": "https://wialon.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Wialon credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/wialon/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Wialon access token** (Wialon Hosting → your profile → Access tokens) and the **data centre** of your account (com, eu, us or org, as in hst-api.wialon.com). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `wialon_get_account` | read | Get the connected account |
| `wialon_search_units` | read | Search units |
| `wialon_get_unit` | read | Get a unit |
| `wialon_list_unit_groups` | read | List unit groups |
| `wialon_list_resources` | read | List resources |
| `wialon_get_unit_messages` | read | Get unit messages |
| `wialon_usage_status` | meta | Usage status (free-tier meter) |
| `wialon_request_feature` | meta | Request a missing feature |
| `wialon_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `wialon_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/wialon/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `wialon_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `wialon_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `wialon_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
