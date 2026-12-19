# eSputnik MCP by usefulapi

Use your [eSputnik](https://esputnik.com) account from Claude, Cursor, or any MCP client. Read contacts, segments, broadcasts, message templates and balances, and add or update contacts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://esputnik.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://esputnik.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http esputnik https://esputnik.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=esputnik&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fesputnik.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "esputnik": {
      "url": "https://esputnik.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your eSputnik credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/esputnik/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **eSputnik login** and an **eSputnik API key** (create the key in your eSputnik account). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `esputnik_get_account_info` | read | Get account info |
| `esputnik_get_balance` | read | Get balance |
| `esputnik_get_balance_history` | read | Get billing history |
| `esputnik_list_subscriptions` | read | List subscription categories |
| `esputnik_search_contacts` | read | Search contacts |
| `esputnik_get_contact` | read | Get contact |
| `esputnik_get_contact_subscriptions` | read | Get contact subscriptions |
| `esputnik_get_contact_activity` | read | Get contact activity |
| `esputnik_get_contact_message_history` | read | Get contact message history |
| `esputnik_list_segments` | read | List segments |
| `esputnik_get_segment_contacts` | read | Get segment contacts |
| `esputnik_list_workflows` | read | List workflows |
| `esputnik_list_broadcasts` | read | List broadcasts |
| `esputnik_get_broadcast` | read | Get broadcast |
| `esputnik_search_email_messages` | read | Search email messages |
| `esputnik_get_email_message` | read | Get email message |
| `esputnik_search_sms_messages` | read | Search SMS messages |
| `esputnik_get_message_status` | read | Get message status |
| `esputnik_get_import_status` | read | Get import status |
| `esputnik_list_address_books` | read | List address books |
| `esputnik_list_additional_fields` | read | List additional fields |
| `esputnik_upsert_contacts` | **write** | Add or update contacts |
| `esputnik_usage_status` | meta | Usage status (free-tier meter) |
| `esputnik_request_feature` | meta | Request a missing feature |
| `esputnik_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `esputnik_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/esputnik/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `esputnik_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `esputnik_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `esputnik_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
