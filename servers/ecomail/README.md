# Ecomail MCP by usefulapi

Use your [Ecomail](https://ecomail.cz) account from Claude, Cursor, or any MCP client. It reads lists, subscribers and campaign stats, and it adds subscribers and creates draft campaigns. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://ecomail.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://ecomail.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http ecomail https://ecomail.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=ecomail&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fecomail.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "ecomail": {
      "url": "https://ecomail.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Ecomail credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/ecomail/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Ecomail API key** (Manage your account → For developers → Copy API Key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `ecomail_list_lists` | read | List subscriber lists |
| `ecomail_get_list` | read | Get a list |
| `ecomail_get_segments` | read | Get list segments |
| `ecomail_list_subscribers` | read | List subscribers in a list |
| `ecomail_get_list_subscriber` | read | Get a subscriber in a list |
| `ecomail_get_subscriber` | read | Get a subscriber across the account |
| `ecomail_find_contact` | read | Find a contact by email |
| `ecomail_get_subscriber_events` | read | Get a subscriber's events |
| `ecomail_list_campaigns` | read | List campaigns |
| `ecomail_get_campaign` | read | Get a campaign |
| `ecomail_get_campaign_stats` | read | Get campaign stats |
| `ecomail_list_automations` | read | List automations |
| `ecomail_get_automation_stats` | read | Get automation stats |
| `ecomail_list_templates` | read | List templates |
| `ecomail_get_template` | read | Get a template |
| `ecomail_list_domains` | read | List sending domains |
| `ecomail_get_transactional_stats` | read | Get transactional email stats |
| `ecomail_list_transactions` | read | List e-commerce transactions |
| `ecomail_get_webhook_url` | read | Get the campaign stats webhook |
| `ecomail_subscribe_contact` | **write** | Add or update a subscriber in a list |
| `ecomail_update_subscriber` | **write** | Update a subscriber's profile in a list |
| `ecomail_unsubscribe_contact` | **write** | Unsubscribe a subscriber from a list |
| `ecomail_create_draft_campaign` | **write** | Create a draft campaign |
| `ecomail_track_event` | **write** | Track a subscriber event |
| `ecomail_usage_status` | meta | Usage status (free-tier meter) |
| `ecomail_request_feature` | meta | Request a missing feature |
| `ecomail_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `ecomail_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/ecomail/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `ecomail_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `ecomail_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `ecomail_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
