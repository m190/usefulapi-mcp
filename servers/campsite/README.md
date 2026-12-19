# CampSite MCP by usefulapi

Use your [CampSite](https://campmanagement.com/) account from Claude, Cursor or another MCP client. Review enrollment and capacity, look up campers and families, and read saved reports.

**Live endpoint:** `https://campsite.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://campsite.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http campsite https://campsite.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=campsite&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcampsite.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "campsite": {
      "url": "https://campsite.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your CampSite credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/campsite/

<!-- connect:end (generated above, edit below) -->

Enter the camp initials and the API key for a dedicated CampSite integration user. Generate the key in My Profile after the API module is enabled.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `campsite_get_enrollment_summary` | read | Get enrollment summary |
| `campsite_get_family` | read | Get family |
| `campsite_get_camper` | read | Get camper |
| `campsite_get_saved_report` | read | Get saved report |
| `campsite_usage_status` | meta | Usage status (free-tier meter) |
| `campsite_request_feature` | meta | Request a missing feature |
| `campsite_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `campsite_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/campsite/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `campsite_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `campsite_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `campsite_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
