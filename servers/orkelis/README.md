# Orkelis MCP by usefulapi

Use your [Orkelis](https://orkelis.app) account from Claude, Cursor, or any MCP client. Read agents, plannings, absences and time entries, add, change or deactivate agents, and add or cancel absences. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://orkelis.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://orkelis.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http orkelis https://orkelis.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=orkelis&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Forkelis.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "orkelis": {
      "url": "https://orkelis.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Orkelis credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/orkelis/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Orkelis API key**, created in Orkelis under **Clés API** by an admin on a Pro or Enterprise plan. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `orkelis_list_users` | read | List users |
| `orkelis_get_user` | read | Get a user |
| `orkelis_create_user` | **write** | Add a user |
| `orkelis_update_user` | **write** | Update a user |
| `orkelis_deactivate_user` | **write** | Deactivate a user |
| `orkelis_list_plannings` | read | List plannings |
| `orkelis_list_absences` | read | List absences |
| `orkelis_create_absence` | **write** | Add an absence |
| `orkelis_cancel_absence` | **write** | Cancel an absence |
| `orkelis_list_time_entries` | read | List time entries |
| `orkelis_usage_status` | meta | Usage status (free-tier meter) |
| `orkelis_request_feature` | meta | Request a missing feature |
| `orkelis_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `orkelis_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/orkelis/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `orkelis_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `orkelis_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `orkelis_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
