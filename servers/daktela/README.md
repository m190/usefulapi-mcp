# Daktela MCP by usefulapi

Use your [Daktela](https://www.daktela.com) account from Claude, Cursor, or any MCP client. It reads tickets, calls, transcripts, emails, chats, contacts, accounts, CRM records, campaigns, knowledge base articles and agent status, and it cannot change any record. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://daktela.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://daktela.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http daktela https://daktela.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=daktela&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdaktela.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "daktela": {
      "url": "https://daktela.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Daktela credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/daktela/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Daktela instance name** (the part before .daktela.com, for example acme) and a **Daktela access token** from your user details. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `daktela_list_tickets` | read | List tickets |
| `daktela_get_ticket` | read | Get ticket |
| `daktela_count_tickets` | read | Count tickets |
| `daktela_list_ticket_categories` | read | List ticket categories |
| `daktela_list_activities` | read | List activities |
| `daktela_list_calls` | read | List calls |
| `daktela_get_call` | read | Get call |
| `daktela_list_call_transcripts` | read | List call transcripts |
| `daktela_list_emails` | read | List emails |
| `daktela_get_email` | read | Get email |
| `daktela_list_chats` | read | List chats |
| `daktela_list_contacts` | read | List contacts |
| `daktela_get_contact` | read | Get contact |
| `daktela_list_accounts` | read | List accounts |
| `daktela_get_account` | read | Get account |
| `daktela_list_crm_records` | read | List CRM records |
| `daktela_list_campaign_records` | read | List campaign records |
| `daktela_list_campaign_types` | read | List campaign types |
| `daktela_list_articles` | read | List knowledge base articles |
| `daktela_list_article_folders` | read | List article folders |
| `daktela_get_article` | read | Get article |
| `daktela_list_realtime_sessions` | read | List real-time sessions |
| `daktela_list_users` | read | List users |
| `daktela_list_queues` | read | List queues |
| `daktela_list_groups` | read | List groups |
| `daktela_list_statuses` | read | List statuses |
| `daktela_list_pauses` | read | List pauses |
| `daktela_list_templates` | read | List templates |
| `daktela_usage_status` | meta | Usage status (free-tier meter) |
| `daktela_request_feature` | meta | Request a missing feature |
| `daktela_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `daktela_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/daktela/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `daktela_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `daktela_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `daktela_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
