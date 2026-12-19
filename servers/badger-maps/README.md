# Badger Maps MCP by usefulapi

Use your [Badger Maps](https://www.badgermapping.com) account from Claude, Cursor, or any MCP client. Read your accounts, routes and check-ins, and add a check-in to an account. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://badger-maps.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://badger-maps.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http badger-maps https://badger-maps.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=badger-maps&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbadger-maps.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "badger-maps": {
      "url": "https://badger-maps.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Badger Maps credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/badger-maps/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Badger Maps username or email** and **Badger Maps password**, the same credentials you use to sign in to Badger Maps (the password is sent once for an API token and is not stored). The server validates the login and stores the API token per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `badgermaps_get_profile` | read | Get my profile |
| `badgermaps_search_users` | read | Find a Badger user |
| `badgermaps_list_accounts` | read | List accounts |
| `badgermaps_get_account` | read | Get account details |
| `badgermaps_list_routes` | read | List routes |
| `badgermaps_get_route` | read | Get route details |
| `badgermaps_list_checkins` | read | List check-ins for an account |
| `badgermaps_create_checkin` | **write** | Create a check-in |
| `badgermaps_usage_status` | meta | Usage status (free-tier meter) |
| `badgermaps_request_feature` | meta | Request a missing feature |
| `badgermaps_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `badgermaps_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/badger-maps/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `badgermaps_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `badgermaps_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `badgermaps_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
