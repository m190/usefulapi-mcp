# Wachete MCP by usefulapi

Use your [Wachete](https://www.wachete.com) account from Claude, Cursor, or any MCP client. Read wachets, check history and notifications, and create, move or delete wachets. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://wachete.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://wachete.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http wachete https://wachete.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=wachete&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwachete.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "wachete": {
      "url": "https://wachete.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Wachete credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/wachete/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Wachete user ID** and **API key** from your user profile (API section). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `wachete_list_folder` | read | List folder contents |
| `wachete_search_wachets` | read | Search wachets |
| `wachete_get_wachet` | read | Get wachet |
| `wachete_get_wachet_history` | read | Get wachet history |
| `wachete_get_wachet_pages` | read | Get crawler pages |
| `wachete_list_notifications` | read | List notifications |
| `wachete_get_notification` | read | Get notification content |
| `wachete_create_wachet` | **write** | Create wachet |
| `wachete_update_wachet` | **write** | Update wachet |
| `wachete_move_to_folder` | **write** | Move wachets and folders |
| `wachete_create_folder` | **write** | Create folder |
| `wachete_delete_wachet` | **write** | Delete wachet |
| `wachete_usage_status` | meta | Usage status (free-tier meter) |
| `wachete_request_feature` | meta | Request a missing feature |
| `wachete_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `wachete_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/wachete/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `wachete_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `wachete_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `wachete_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
