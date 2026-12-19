# Perdoo MCP by usefulapi

Use your [Perdoo](https://www.perdoo.com) account from Claude, Cursor, or any MCP client. Read objectives, key results, KPIs, initiatives, strategic pillars, timeframes, users and groups. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://perdoo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://perdoo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http perdoo https://perdoo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=perdoo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fperdoo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "perdoo": {
      "url": "https://perdoo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Perdoo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/perdoo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Perdoo Personal API token** (64 hexadecimal characters, created under Personal settings → API tokens in Perdoo; the API needs a Premium or Supreme plan). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `perdoo_get_me` | read | Get current user |
| `perdoo_list_timeframes` | read | List timeframes |
| `perdoo_list_users` | read | List users |
| `perdoo_list_groups` | read | List groups |
| `perdoo_list_objectives` | read | List objectives |
| `perdoo_get_objective` | read | Get objective |
| `perdoo_list_key_results` | read | List key results |
| `perdoo_get_key_result` | read | Get key result |
| `perdoo_list_kpis` | read | List KPIs |
| `perdoo_get_kpi` | read | Get KPI |
| `perdoo_list_initiatives` | read | List initiatives |
| `perdoo_list_strategic_pillars` | read | List strategic pillars |
| `perdoo_get_strategic_pillar` | read | Get strategic pillar |
| `perdoo_usage_status` | meta | Usage status (free-tier meter) |
| `perdoo_request_feature` | meta | Request a missing feature |
| `perdoo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `perdoo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/perdoo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `perdoo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `perdoo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `perdoo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
