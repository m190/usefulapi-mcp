# Textmagic MCP by usefulapi

Use your [Textmagic](https://www.textmagic.com) account from Claude, Cursor, or any MCP client. Check credits and prices, read messages and contacts, and send SMS. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://textmagic.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://textmagic.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http textmagic https://textmagic.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=textmagic&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftextmagic.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "textmagic": {
      "url": "https://textmagic.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Textmagic credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/textmagic/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Textmagic username** and **API key** (Settings → API). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `textmagic_get_account` | read | Get account |
| `textmagic_check_message_price` | read | Check message price |
| `textmagic_list_messages` | read | List sent messages |
| `textmagic_search_messages` | read | Search sent messages |
| `textmagic_get_message` | read | Get a sent message |
| `textmagic_list_sessions` | read | List message sessions |
| `textmagic_list_contacts` | read | List contacts |
| `textmagic_search_contacts` | read | Search contacts |
| `textmagic_get_contact` | read | Get a contact |
| `textmagic_get_contact_by_phone` | read | Get a contact by phone |
| `textmagic_list_lists` | read | List contact lists |
| `textmagic_get_list` | read | Get a contact list |
| `textmagic_list_contacts_in_list` | read | List contacts in a list |
| `textmagic_list_unsubscribers` | read | List unsubscribed contacts |
| `textmagic_list_sender_ids` | read | List sender IDs |
| `textmagic_send_sms` | **write** | Send an SMS |
| `textmagic_usage_status` | meta | Usage status (free-tier meter) |
| `textmagic_request_feature` | meta | Request a missing feature |
| `textmagic_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `textmagic_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/textmagic/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `textmagic_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `textmagic_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `textmagic_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
