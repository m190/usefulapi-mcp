# MailerSend MCP by usefulapi

Use your [MailerSend](https://www.mailersend.com) account from Claude, Cursor, or any MCP client. It reads messages, delivery activity, domains and suppression lists, and it can send one email when you ask. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mailersend.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mailersend.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mailersend https://mailersend.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mailersend&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmailersend.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mailersend": {
      "url": "https://mailersend.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your MailerSend credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mailersend/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **MailerSend API token** (create or copy it in your MailerSend account, in the API tokens section). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mailersend_get_api_quota` | read | Get API quota |
| `mailersend_list_domains` | read | List domains |
| `mailersend_get_domain` | read | Get a domain |
| `mailersend_get_domain_dns_records` | read | Get domain DNS records |
| `mailersend_get_domain_verification_status` | read | Get domain verification status |
| `mailersend_list_messages` | read | List messages |
| `mailersend_get_message` | read | Get a message |
| `mailersend_list_activity` | read | List activity for a domain |
| `mailersend_get_activity` | read | Get one activity event |
| `mailersend_get_analytics_by_date` | read | Get analytics by date |
| `mailersend_list_recipients` | read | List recipients |
| `mailersend_get_recipient` | read | Get a recipient |
| `mailersend_list_suppressions` | read | List a suppression list |
| `mailersend_list_templates` | read | List templates |
| `mailersend_list_scheduled_messages` | read | List scheduled messages |
| `mailersend_list_sender_identities` | read | List sender identities |
| `mailersend_list_webhooks` | read | List webhooks |
| `mailersend_send_email` | **write** | Send an email |
| `mailersend_usage_status` | meta | Usage status (free-tier meter) |
| `mailersend_request_feature` | meta | Request a missing feature |
| `mailersend_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mailersend_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mailersend/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mailersend_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mailersend_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mailersend_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
