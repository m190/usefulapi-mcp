# Communal MCP by usefulapi

Use your [Communal](https://getcommunal.com/) account from Claude, Cursor or another MCP client. Find recreation programs and registration opportunities, then review signups and attendance sheets.

**Live endpoint:** `https://communal.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://communal.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http communal https://communal.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=communal&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcommunal.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "communal": {
      "url": "https://communal.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Communal credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/communal/

<!-- connect:end (generated above, edit below) -->

Create an organization API key in Communal. The account’s permissions determine which records the connection can read.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `communal_list_programs` | read | List programs |
| `communal_get_program` | read | Get program |
| `communal_list_registration_opportunities` | read | List registration opportunities |
| `communal_list_signups` | read | List signups |
| `communal_list_attendance_sheets` | read | List attendance sheets |
| `communal_usage_status` | meta | Usage status (free-tier meter) |
| `communal_request_feature` | meta | Request a missing feature |
| `communal_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `communal_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/communal/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `communal_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `communal_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `communal_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
