# Arketa MCP by usefulapi

Use your [Arketa](https://www.arketa.com) account from Claude, Cursor, or any MCP client. It reads classes, reservations, clients and purchases, and books clients or checks them in. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://arketa.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://arketa.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http arketa https://arketa.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=arketa&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Farketa.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "arketa": {
      "url": "https://arketa.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Arketa credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/arketa/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Arketa Partner ID** and **API key** (Settings → Integrations → Arketa Partner API → Generate API key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `arketa_list_locations` | read | List studio locations |
| `arketa_list_rooms` | read | List rooms at a location |
| `arketa_list_classes` | read | List classes |
| `arketa_get_class` | read | Get a class |
| `arketa_list_class_reservations` | read | List reservations for a class |
| `arketa_list_clients` | read | List clients |
| `arketa_get_client` | read | Get a client |
| `arketa_list_purchases` | read | List client purchases |
| `arketa_list_referrals` | read | List referrals |
| `arketa_create_reservation` | **write** | Book a client into a class |
| `arketa_check_in_reservation` | **write** | Check a client in |
| `arketa_usage_status` | meta | Usage status (free-tier meter) |
| `arketa_request_feature` | meta | Request a missing feature |
| `arketa_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `arketa_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/arketa/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `arketa_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `arketa_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `arketa_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
