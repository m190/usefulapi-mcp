# Hostex MCP by usefulapi

Use your [Hostex](https://hostex.io) account from Claude, Cursor, or any MCP client. It reads properties, reservations, guests, conversations, reviews, tasks and income, and can send guest messages and create or change tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://hostex.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hostex.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hostex https://hostex.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hostex&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhostex.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hostex": {
      "url": "https://hostex.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Hostex credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hostex/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Hostex access token**. Create it in the Hostex Host Portal under **OpenAPI Settings** → **+ Add new**; choose read-only or writable. Writable is needed to send messages and change tasks. A Hostex subscription with OpenAPI access is needed. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hostex_get_account` | read | Get the account |
| `hostex_list_properties` | read | List properties |
| `hostex_list_room_types` | read | List room types |
| `hostex_list_channel_accounts` | read | List channel accounts |
| `hostex_list_listings` | read | List channel listings |
| `hostex_get_availabilities` | read | Get availability |
| `hostex_list_reservations` | read | List reservations |
| `hostex_list_reservation_guests` | read | List reservation guests |
| `hostex_list_conversations` | read | List conversations |
| `hostex_get_conversation` | read | Get a conversation |
| `hostex_send_message` | **write** | Send a message to a guest |
| `hostex_list_reviews` | read | List reviews |
| `hostex_list_tasks` | read | List tasks |
| `hostex_create_task` | **write** | Create a task |
| `hostex_update_task` | **write** | Update a task |
| `hostex_list_transactions` | read | List income and expenses |
| `hostex_usage_status` | meta | Usage status (free-tier meter) |
| `hostex_request_feature` | meta | Request a missing feature |
| `hostex_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hostex_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hostex/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hostex_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hostex_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hostex_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
