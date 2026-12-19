# Swum MCP by usefulapi

Use your [Swum](https://swum.ai/) account from Claude, Cursor or another MCP client. Review swim schedules, open spots, rosters, attendance and private lessons.

**Live endpoint:** `https://swum.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://swum.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http swum https://swum.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=swum&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fswum.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "swum": {
      "url": "https://swum.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Swum credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/swum/

<!-- connect:end (generated above, edit below) -->

Use a school API key with Classes read permission. Add Attendance or Lessons read permissions for those records.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `swum_list_classes` | read | List swim classes |
| `swum_list_class_instances` | read | List class occurrences |
| `swum_get_open_spots` | read | Get open spots |
| `swum_get_class_roster` | read | Get class roster |
| `swum_list_attendance` | read | List swim class attendance |
| `swum_list_lessons` | read | List private lessons |
| `swum_usage_status` | meta | Usage status (free-tier meter) |
| `swum_request_feature` | meta | Request a missing feature |
| `swum_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `swum_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/swum/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `swum_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `swum_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `swum_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
