# Mailmodo MCP by usefulapi

Use your [Mailmodo](https://www.mailmodo.com) account from Claude, Cursor, or any MCP client. Read campaigns, reports, contact lists and contacts, and add or remove list members, record contact events and unsubscribe contacts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mailmodo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mailmodo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mailmodo https://mailmodo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mailmodo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmailmodo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mailmodo": {
      "url": "https://mailmodo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mailmodo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mailmodo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Mailmodo API key** (Settings → API Keys → Show API Key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mailmodo_list_templates` | read | List email templates |
| `mailmodo_list_campaigns` | read | List campaigns |
| `mailmodo_get_campaign_report` | read | Get campaign report |
| `mailmodo_list_contact_lists` | read | List contact lists |
| `mailmodo_get_contact` | read | Get contact details |
| `mailmodo_add_contact_to_list` | **write** | Add contact to list |
| `mailmodo_add_contacts_to_list_bulk` | **write** | Add many contacts to list |
| `mailmodo_remove_contact_from_list` | **write** | Remove contact from list |
| `mailmodo_unsubscribe_contact` | **write** | Unsubscribe contact |
| `mailmodo_add_event` | **write** | Record contact event |
| `mailmodo_trigger_campaign` | **write** | Send one triggered email |
| `mailmodo_usage_status` | meta | Usage status (free-tier meter) |
| `mailmodo_request_feature` | meta | Request a missing feature |
| `mailmodo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mailmodo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mailmodo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mailmodo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mailmodo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mailmodo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
