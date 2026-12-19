# Mobile Text Alerts MCP by usefulapi

Use your [Mobile Text Alerts](https://mobile-text-alerts.com) account from Claude, Cursor, or any MCP client. The server reads subscribers, groups, sent messages and unsubscribes, and can send texts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mobile-text-alerts.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mobile-text-alerts.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mobile-text-alerts https://mobile-text-alerts.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mobile-text-alerts&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmobile-text-alerts.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mobile-text-alerts": {
      "url": "https://mobile-text-alerts.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mobile Text Alerts credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mobile-text-alerts/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Mobile Text Alerts API key**, created in the dashboard under Settings → Developer → Developer Resources → GENERATE A NEW KEY. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mobiletextalerts_list_subscribers` | read | List subscribers |
| `mobiletextalerts_get_subscriber` | read | Get a subscriber |
| `mobiletextalerts_list_groups` | read | List groups |
| `mobiletextalerts_get_group` | read | Get a group |
| `mobiletextalerts_list_sent_messages` | read | List sent messages |
| `mobiletextalerts_get_sent_message` | read | Get a sent message |
| `mobiletextalerts_get_delivery_report` | read | Get a delivery report |
| `mobiletextalerts_get_sent_message_analytics` | read | Get sent message analytics |
| `mobiletextalerts_list_deliveries` | read | List deliveries |
| `mobiletextalerts_list_unsubscribes` | read | List unsubscribes |
| `mobiletextalerts_get_unsubscribe` | read | Check an unsubscribe |
| `mobiletextalerts_get_message_cost` | read | Estimate message cost |
| `mobiletextalerts_send_message` | **write** | Send a text message |
| `mobiletextalerts_create_subscriber` | **write** | Create or update a subscriber |
| `mobiletextalerts_add_subscriber_to_group` | **write** | Add a subscriber to a group |
| `mobiletextalerts_remove_subscriber_from_group` | **write** | Remove a subscriber from a group |
| `mobiletextalerts_usage_status` | meta | Usage status (free-tier meter) |
| `mobiletextalerts_request_feature` | meta | Request a missing feature |
| `mobiletextalerts_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mobiletextalerts_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mobile-text-alerts/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mobiletextalerts_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mobiletextalerts_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mobiletextalerts_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
