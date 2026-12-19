# Elastic Email MCP by usefulapi

Use your [Elastic Email](https://elasticemail.com) account from Claude, Cursor, or any MCP client. It reads sending statistics, campaigns, contacts, lists, suppressions and events, and it can send one transactional email, manage list contacts and pause a campaign. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://elastic-email.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://elastic-email.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http elastic-email https://elastic-email.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=elastic-email&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Felastic-email.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "elastic-email": {
      "url": "https://elastic-email.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Elastic Email credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/elastic-email/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Elastic Email API key** (Elastic Email → Settings → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `elasticemail_get_account` | read | Get account |
| `elasticemail_get_statistics` | read | Get sending statistics |
| `elasticemail_list_campaigns` | read | List campaigns |
| `elasticemail_get_campaign` | read | Get a campaign |
| `elasticemail_get_campaign_statistics` | read | Get campaign statistics |
| `elasticemail_pause_campaign` | **write** | Pause a campaign |
| `elasticemail_list_contacts` | read | List contacts |
| `elasticemail_get_contact` | read | Get a contact |
| `elasticemail_list_lists` | read | List contact lists |
| `elasticemail_get_list_contacts` | read | List contacts in a list |
| `elasticemail_list_suppressions` | read | List suppressions |
| `elasticemail_list_templates` | read | List templates |
| `elasticemail_get_template` | read | Get a template |
| `elasticemail_list_domains` | read | List sending domains |
| `elasticemail_list_events` | read | List email events |
| `elasticemail_get_transaction_events` | read | Get events for a transaction |
| `elasticemail_get_transaction_status` | read | Get status of a transaction |
| `elasticemail_send_email` | **write** | Send an email |
| `elasticemail_add_contacts` | **write** | Add or update contacts |
| `elasticemail_add_contacts_to_list` | **write** | Add contacts to a list |
| `elasticemail_remove_contacts_from_list` | **write** | Remove contacts from a list |
| `elasticemail_usage_status` | meta | Usage status (free-tier meter) |
| `elasticemail_request_feature` | meta | Request a missing feature |
| `elasticemail_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `elasticemail_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/elastic-email/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `elasticemail_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `elasticemail_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `elasticemail_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
