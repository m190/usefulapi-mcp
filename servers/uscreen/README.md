# Uscreen MCP by usefulapi

Use your [Uscreen](https://www.uscreen.tv) account from Claude, Cursor, or any MCP client. Read customers, accesses, subscriptions, invoices, content and video analytics, update a customer's details, or revoke one access. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://uscreen.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://uscreen.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http uscreen https://uscreen.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=uscreen&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fuscreen.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "uscreen": {
      "url": "https://uscreen.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Uscreen credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/uscreen/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your store's **private API key** (Settings → Publisher API; the store needs the UscreenPlus plan). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `uscreen_list_customers` | read | List customers |
| `uscreen_get_customer` | read | Get a customer |
| `uscreen_update_customer` | **write** | Update a customer |
| `uscreen_list_customer_accesses` | read | List a customer's accesses |
| `uscreen_get_customer_access` | read | Get a customer's access |
| `uscreen_revoke_customer_access` | **write** | Revoke a customer's access |
| `uscreen_get_customer_subscription` | read | Get a customer's subscription |
| `uscreen_list_email_topics` | read | List email topics |
| `uscreen_list_groups` | read | List groups |
| `uscreen_list_group_members` | read | List group members |
| `uscreen_list_invoices` | read | List invoices |
| `uscreen_get_invoice` | read | Get an invoice |
| `uscreen_list_offers` | read | List offers |
| `uscreen_get_offer` | read | Get an offer |
| `uscreen_list_contents` | read | List content |
| `uscreen_get_content` | read | Get content |
| `uscreen_list_playlist_items` | read | List playlist items |
| `uscreen_get_video_views` | read | Get video views |
| `uscreen_get_video_views_summary` | read | Get video views summary |
| `uscreen_get_total_watch_time` | read | Get total watch time |
| `uscreen_usage_status` | meta | Usage status (free-tier meter) |
| `uscreen_request_feature` | meta | Request a missing feature |
| `uscreen_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `uscreen_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/uscreen/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `uscreen_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `uscreen_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `uscreen_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
