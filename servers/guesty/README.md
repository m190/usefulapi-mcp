# Guesty MCP by usefulapi

Use your [Guesty](https://www.guesty.com) account from Claude, Cursor, or any MCP client. Read listings, calendars, reservations, guests, tasks and inbox conversations, and create operations tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://guesty.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://guesty.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http guesty https://guesty.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=guesty&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fguesty.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "guesty": {
      "url": "https://guesty.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Guesty credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/guesty/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Client ID** and **Client Secret** from a Guesty API application (Integrations → Developer tools → OAuth applications). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `guesty_get_account` | read | Get account |
| `guesty_list_listings` | read | List listings |
| `guesty_get_listing` | read | Get listing |
| `guesty_get_listing_calendar` | read | Get listing calendar |
| `guesty_search_reservations` | read | Search reservations |
| `guesty_list_guests` | read | List guests |
| `guesty_get_guest` | read | Get guest |
| `guesty_list_tasks` | read | List tasks |
| `guesty_get_task` | read | Get task |
| `guesty_create_task` | **write** | Create task |
| `guesty_list_conversations` | read | List conversations |
| `guesty_list_conversation_posts` | read | List conversation messages |
| `guesty_list_owners` | read | List owners |
| `guesty_list_reviews` | read | List reviews |
| `guesty_usage_status` | meta | Usage status (free-tier meter) |
| `guesty_request_feature` | meta | Request a missing feature |
| `guesty_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `guesty_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/guesty/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `guesty_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `guesty_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `guesty_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
