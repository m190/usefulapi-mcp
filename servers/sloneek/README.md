# Sloneek MCP by usefulapi

Use your [Sloneek](https://www.sloneek.com) account from Claude, Cursor, or any MCP client. Reads company users, attendance summaries, absence options, countries, client projects and HR documents. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sloneek.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sloneek.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sloneek https://sloneek.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sloneek&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsloneek.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sloneek": {
      "url": "https://sloneek.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Sloneek credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sloneek/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Sloneek personal API token** (your profile → Personal API tokens; Sloneek shows it once). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sloneek_list_users` | read | List company users |
| `sloneek_get_monthly_attendance_summary` | read | Get monthly attendance summary |
| `sloneek_list_absence_options` | read | List absence options |
| `sloneek_list_countries` | read | List allowed countries |
| `sloneek_list_client_projects` | read | List client projects |
| `sloneek_list_documents` | read | List documents |
| `sloneek_usage_status` | meta | Usage status (free-tier meter) |
| `sloneek_request_feature` | meta | Request a missing feature |
| `sloneek_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sloneek_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sloneek/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sloneek_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sloneek_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sloneek_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
