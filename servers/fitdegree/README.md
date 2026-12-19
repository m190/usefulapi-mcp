# fitDEGREE MCP by usefulapi

Use your [fitDEGREE](https://fitdegree.com) account from Claude, Cursor, or any MCP client. It reads locations, classes, sessions, bookings, members, sales and staff. It is read only. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://fitdegree.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://fitdegree.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http fitdegree https://fitdegree.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=fitdegree&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffitdegree.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "fitdegree": {
      "url": "https://fitdegree.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your fitDEGREE credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/fitdegree/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **fitDEGREE API key** (Setup → Integrations → API keys in the fitDEGREE admin). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `fitdegree_get_account` | read | Get the connected account |
| `fitdegree_list_fitspots` | read | List fitspots |
| `fitdegree_list_classes` | read | List classes |
| `fitdegree_list_registrables` | read | List bookable sessions |
| `fitdegree_list_registrations` | read | List bookings |
| `fitdegree_list_users` | read | List members |
| `fitdegree_list_sales` | read | List sales |
| `fitdegree_list_team_members` | read | List team members |
| `fitdegree_usage_status` | meta | Usage status (free-tier meter) |
| `fitdegree_request_feature` | meta | Request a missing feature |
| `fitdegree_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `fitdegree_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/fitdegree/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `fitdegree_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `fitdegree_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `fitdegree_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
