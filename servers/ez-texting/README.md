# EZ Texting MCP by usefulapi

Use your [EZ Texting](https://www.eztexting.com) account from Claude, Cursor, or any MCP client. Read messages, conversations, contacts, groups and campaign reports, and send texts or create and update contacts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://ez-texting.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://ez-texting.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http ez-texting https://ez-texting.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=ez-texting&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fez-texting.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "ez-texting": {
      "url": "https://ez-texting.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your EZ Texting credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/ez-texting/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **EZ Texting username** and **EZ Texting password** (the login you use for EZ Texting). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `eztexting_get_credit_balance` | read | Get credit balance |
| `eztexting_list_keywords` | read | List keywords |
| `eztexting_list_contacts` | read | List contacts |
| `eztexting_get_contact` | read | Get a contact |
| `eztexting_list_contact_groups` | read | List contact groups |
| `eztexting_get_contact_group` | read | Get a contact group |
| `eztexting_list_messages` | read | List messages |
| `eztexting_list_conversations` | read | List conversations |
| `eztexting_list_conversation_messages` | read | List conversation messages |
| `eztexting_list_campaigns` | read | List campaigns |
| `eztexting_get_message_report` | read | Get a message report |
| `eztexting_list_message_report_deliveries` | read | List recipients by delivery status |
| `eztexting_send_message` | **write** | Send a text message |
| `eztexting_upsert_contact` | **write** | Create or update a contact |
| `eztexting_usage_status` | meta | Usage status (free-tier meter) |
| `eztexting_request_feature` | meta | Request a missing feature |
| `eztexting_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `eztexting_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/ez-texting/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `eztexting_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `eztexting_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `eztexting_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
