# WATI MCP by usefulapi

Use your [WATI](https://www.wati.io) account from Claude, Cursor, or any MCP client. Read channels, contacts, conversations and broadcasts, and send WhatsApp text messages. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://wati.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://wati.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http wati https://wati.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=wati&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwati.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "wati": {
      "url": "https://wati.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your WATI credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/wati/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **WATI API token** (Connectors → API Tokens) and, if needed, your **API host** (WATI shows it next to the token). The server validates the token and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `wati_list_channels` | read | List channels |
| `wati_list_contacts` | read | List contacts |
| `wati_get_contact` | read | Get contact |
| `wati_get_contact_count` | read | Get contact count |
| `wati_get_messages` | read | Get conversation messages |
| `wati_list_templates` | read | List message templates |
| `wati_get_template` | read | Get message template |
| `wati_list_broadcasts` | read | List broadcast campaigns |
| `wati_get_broadcast` | read | Get broadcast campaign |
| `wati_get_broadcast_overview` | read | Get broadcast overview |
| `wati_send_text_message` | **write** | Send WhatsApp text message |
| `wati_add_contact` | **write** | Add contact |
| `wati_update_conversation_status` | **write** | Update conversation status |
| `wati_usage_status` | meta | Usage status (free-tier meter) |
| `wati_request_feature` | meta | Request a missing feature |
| `wati_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `wati_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/wati/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `wati_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `wati_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `wati_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
