# Mailcoach MCP by usefulapi

Use your [Mailcoach](https://mailcoach.app) account from Claude, Cursor, or any MCP client. It reads lists, subscribers, campaigns, templates and sends, and it can create a campaign draft, send a test copy or send one transactional email. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mailcoach.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mailcoach.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mailcoach https://mailcoach.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mailcoach&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmailcoach.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mailcoach": {
      "url": "https://mailcoach.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mailcoach credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mailcoach/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Mailcoach team** (the yourteam part of yourteam.mailcoach.app) and a **Mailcoach API token** (on your team domain under account settings → API Tokens, with All API endpoints). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mailcoach_get_user` | read | Get the token owner |
| `mailcoach_list_email_lists` | read | List email lists |
| `mailcoach_get_email_list` | read | Get an email list |
| `mailcoach_list_subscribers` | read | List subscribers |
| `mailcoach_get_subscriber` | read | Get a subscriber |
| `mailcoach_list_tags` | read | List tags of a list |
| `mailcoach_list_segments` | read | List segments of a list |
| `mailcoach_list_campaigns` | read | List campaigns |
| `mailcoach_get_campaign` | read | Get a campaign |
| `mailcoach_get_campaign_activity` | read | Get campaign activity |
| `mailcoach_list_templates` | read | List templates |
| `mailcoach_list_transactional_templates` | read | List transactional templates |
| `mailcoach_list_sends` | read | List sends |
| `mailcoach_get_send` | read | Get a send |
| `mailcoach_create_campaign` | **write** | Create a campaign draft |
| `mailcoach_update_campaign` | **write** | Update a campaign draft |
| `mailcoach_send_campaign_test` | **write** | Send a campaign test |
| `mailcoach_add_subscriber` | **write** | Add or update a subscriber |
| `mailcoach_update_subscriber` | **write** | Update a subscriber |
| `mailcoach_send_transactional_email` | **write** | Send a transactional email |
| `mailcoach_usage_status` | meta | Usage status (free-tier meter) |
| `mailcoach_request_feature` | meta | Request a missing feature |
| `mailcoach_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mailcoach_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mailcoach/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mailcoach_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mailcoach_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mailcoach_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
