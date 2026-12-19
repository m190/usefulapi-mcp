# PushEngage MCP by usefulapi

Use your [PushEngage](https://www.pushengage.com) account from Claude,
Cursor, or any MCP client. Read notifications, segments, subscriber analytics and campaigns, and create push notifications and segments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://pushengage.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://pushengage.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http pushengage https://pushengage.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=pushengage&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpushengage.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "pushengage": {
      "url": "https://pushengage.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your PushEngage credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/pushengage/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **PushEngage site API key** (Site Settings → Site Details → API Key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `pushengage_list_notifications` | read | List notifications |
| `pushengage_list_segments` | read | List segments |
| `pushengage_check_subscriber` | read | Check a subscriber |
| `pushengage_get_subscriber_analytics` | read | Subscriber analytics summary |
| `pushengage_get_analytics_summary` | read | Analytics summary |
| `pushengage_list_drips` | read | List drip campaigns |
| `pushengage_get_drip` | read | Get a drip campaign |
| `pushengage_list_triggers` | read | List triggered campaigns |
| `pushengage_get_trigger` | read | Get a triggered campaign |
| `pushengage_create_notification` | **write** | Create a notification |
| `pushengage_create_segment` | **write** | Create a segment |
| `pushengage_delete_segment` | **write** | Delete a segment |
| `pushengage_usage_status` | meta | Usage status (free-tier meter) |
| `pushengage_request_feature` | meta | Request a missing feature |
| `pushengage_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `pushengage_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/pushengage/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `pushengage_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `pushengage_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `pushengage_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
