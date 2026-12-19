# Gallabox MCP by usefulapi

Use your [Gallabox](https://gallabox.com) account from Claude, Cursor, or any MCP client. Read contacts, users, channels, templates and message status, and send WhatsApp text or template messages. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://gallabox.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://gallabox.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http gallabox https://gallabox.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=gallabox&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fgallabox.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "gallabox": {
      "url": "https://gallabox.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Gallabox credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/gallabox/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Gallabox API key**, **API secret** and **account ID** (Gallabox → Settings → Developer → API Keys; the account ID is the 24-character id of your account). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `gallabox_list_users` | read | List users and channels |
| `gallabox_list_webhooks` | read | List webhooks |
| `gallabox_search_contacts` | read | Search contacts |
| `gallabox_get_contact_by_phone` | read | Get contact by phone |
| `gallabox_get_contact` | read | Get a contact |
| `gallabox_add_contact` | **write** | Add a contact |
| `gallabox_get_message_status` | read | Get message status |
| `gallabox_list_whatsapp_templates` | read | List WhatsApp templates |
| `gallabox_get_whatsapp_template` | read | Get a WhatsApp template |
| `gallabox_send_text_message` | **write** | Send a WhatsApp text message |
| `gallabox_send_template_message` | **write** | Send a WhatsApp template message |
| `gallabox_resolve_conversation` | **write** | Resolve a conversation |
| `gallabox_usage_status` | meta | Usage status (free-tier meter) |
| `gallabox_request_feature` | meta | Request a missing feature |
| `gallabox_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `gallabox_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/gallabox/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `gallabox_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `gallabox_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `gallabox_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
