# Mailjet MCP by usefulapi

Use your [Mailjet](https://www.mailjet.com) account from Claude, Cursor, or any MCP client. Read contacts, contact lists, campaigns and sent messages, add contacts to lists, and send one transactional email. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mailjet.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mailjet.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mailjet https://mailjet.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mailjet&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmailjet.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mailjet": {
      "url": "https://mailjet.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mailjet credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mailjet/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Mailjet API key** and **Secret key** (REST API → API Key Management). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mailjet_list_contact_lists` | read | List contact lists |
| `mailjet_get_contact_list` | read | Get a contact list |
| `mailjet_list_contacts` | read | List contacts |
| `mailjet_get_contact` | read | Get a contact |
| `mailjet_create_contact` | **write** | Create a contact |
| `mailjet_add_contact_to_list` | **write** | Add a contact to a list |
| `mailjet_list_campaigns` | read | List campaigns |
| `mailjet_list_messages` | read | List sent messages |
| `mailjet_get_message` | read | Get a sent message |
| `mailjet_list_senders` | read | List senders |
| `mailjet_send_email` | **write** | Send an email |
| `mailjet_usage_status` | meta | Usage status (free-tier meter) |
| `mailjet_request_feature` | meta | Request a missing feature |
| `mailjet_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mailjet_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mailjet/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mailjet_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mailjet_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mailjet_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
