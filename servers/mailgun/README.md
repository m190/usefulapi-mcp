# Mailgun MCP by usefulapi

Use your [Mailgun](https://www.mailgun.com) account from Claude, Cursor, or any MCP client. It reads sending domains and their DNS status, delivery events, bounces, unsubscribes, complaints and mailing lists, and it can send one email or add a list member. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mailgun.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mailgun.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mailgun https://mailgun.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mailgun&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmailgun.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mailgun": {
      "url": "https://mailgun.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mailgun credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mailgun/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Mailgun primary account API key** (Mailgun → Account Settings → API keys, not a sending key) and your **account region** (US or EU, as chosen when the account was created). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mailgun_list_domains` | read | List domains |
| `mailgun_get_domain` | read | Get a domain |
| `mailgun_get_domain_tracking` | read | Get domain tracking settings |
| `mailgun_get_domain_stats` | read | Get domain stats |
| `mailgun_list_events` | read | List message events |
| `mailgun_list_bounces` | read | List bounced addresses |
| `mailgun_list_unsubscribes` | read | List unsubscribed addresses |
| `mailgun_list_complaints` | read | List spam complaints |
| `mailgun_list_mailing_lists` | read | List mailing lists |
| `mailgun_list_mailing_list_members` | read | List mailing list members |
| `mailgun_list_templates` | read | List templates |
| `mailgun_list_routes` | read | List routes |
| `mailgun_list_tags` | read | List tags |
| `mailgun_send_message` | **write** | Send an email |
| `mailgun_add_mailing_list_member` | **write** | Add a mailing list member |
| `mailgun_verify_domain` | **write** | Re-check domain DNS |
| `mailgun_usage_status` | meta | Usage status (free-tier meter) |
| `mailgun_request_feature` | meta | Request a missing feature |
| `mailgun_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mailgun_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mailgun/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mailgun_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mailgun_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mailgun_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
