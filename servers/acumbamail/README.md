# Acumbamail MCP by usefulapi

Use your [Acumbamail](https://acumbamail.com) account from Claude, Cursor, or any MCP client. Read subscriber lists, campaign statistics and automations, and add or unsubscribe subscribers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://acumbamail.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://acumbamail.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http acumbamail https://acumbamail.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=acumbamail&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Facumbamail.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "acumbamail": {
      "url": "https://acumbamail.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Acumbamail credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/acumbamail/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Acumbamail API auth token**, shown on the API documentation page after you log in. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `acumbamail_get_lists` | read | List subscriber lists |
| `acumbamail_get_list_stats` | read | Get list statistics |
| `acumbamail_get_list_fields` | read | Get list fields |
| `acumbamail_get_merge_fields` | read | Get merge fields |
| `acumbamail_get_list_segments` | read | Get list segments |
| `acumbamail_get_list_forms` | read | Get list sign-up forms |
| `acumbamail_get_list_webhook` | read | Get list webhook |
| `acumbamail_get_subscribers` | read | List subscribers in a list |
| `acumbamail_get_subscriber_details` | read | Get subscriber details |
| `acumbamail_search_subscriber` | read | Search a subscriber across lists |
| `acumbamail_get_inactive_subscribers` | read | List inactive subscribers |
| `acumbamail_get_campaigns` | read | List campaigns |
| `acumbamail_get_campaign` | read | Get campaign basics |
| `acumbamail_get_campaign_clicks` | read | Get campaign clicks |
| `acumbamail_get_campaign_openers` | read | Get campaign openers |
| `acumbamail_get_automations` | read | List automations |
| `acumbamail_get_automation` | read | Get automation details |
| `acumbamail_get_smtp_credits` | read | Get SMTP credits |
| `acumbamail_get_sms_credits` | read | Get SMS credits |
| `acumbamail_get_smtp_webhook` | read | Get SMTP webhook |
| `acumbamail_create_list` | **write** | Create subscriber list |
| `acumbamail_add_subscriber` | **write** | Add subscriber to list |
| `acumbamail_unsubscribe_subscriber` | **write** | Unsubscribe subscriber from list |
| `acumbamail_usage_status` | meta | Usage status (free-tier meter) |
| `acumbamail_request_feature` | meta | Request a missing feature |
| `acumbamail_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `acumbamail_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/acumbamail/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `acumbamail_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `acumbamail_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `acumbamail_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
