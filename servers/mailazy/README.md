# Mailazy MCP by usefulapi

Use your [Mailazy](https://mailazy.com) account from Claude, Cursor, or any MCP client. It reads contacts, lists, newsletters, automations and send logs, and it creates contacts and lists. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mailazy.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mailazy.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mailazy https://mailazy.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mailazy&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmailazy.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mailazy": {
      "url": "https://mailazy.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mailazy credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mailazy/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **product API key** and **product API secret**, from Mailazy under Developers → API keys. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mailazy_get_product` | read | Get connected product |
| `mailazy_list_contacts` | read | List contacts |
| `mailazy_get_contact` | read | Get contact |
| `mailazy_list_lists` | read | List lists |
| `mailazy_list_list_contacts` | read | List contacts on a list |
| `mailazy_list_tags` | read | List tags |
| `mailazy_list_templates` | read | List email templates |
| `mailazy_get_template` | read | Get email template |
| `mailazy_list_newsletters` | read | List newsletters |
| `mailazy_get_newsletter` | read | Get newsletter |
| `mailazy_get_newsletter_insights` | read | Get newsletter insights |
| `mailazy_list_automations` | read | List automations |
| `mailazy_get_automation` | read | Get automation |
| `mailazy_list_suppressions` | read | List suppressions |
| `mailazy_list_send_logs` | read | List send logs |
| `mailazy_list_scheduled_emails` | read | List scheduled emails |
| `mailazy_create_contact` | **write** | Create contact |
| `mailazy_create_list` | **write** | Create list |
| `mailazy_usage_status` | meta | Usage status (free-tier meter) |
| `mailazy_request_feature` | meta | Request a missing feature |
| `mailazy_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mailazy_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mailazy/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mailazy_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mailazy_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mailazy_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
