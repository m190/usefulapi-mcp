# Smartlead MCP by usefulapi

Use your [Smartlead](https://www.smartlead.ai) account from Claude, Cursor, or any MCP client. Read campaigns, leads and analytics, and create draft campaigns or pause leads. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://smartlead.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://smartlead.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http smartlead https://smartlead.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=smartlead&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsmartlead.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "smartlead": {
      "url": "https://smartlead.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Smartlead credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/smartlead/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Smartlead API key** (Settings → API Keys in Smartlead). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `smartlead_check_api_key` | read | Check API key |
| `smartlead_list_campaigns` | read | List campaigns |
| `smartlead_get_campaign` | read | Get campaign |
| `smartlead_get_campaign_sequences` | read | Get campaign sequences |
| `smartlead_get_campaign_analytics` | read | Get campaign analytics |
| `smartlead_get_campaign_analytics_by_date` | read | Get campaign analytics by date |
| `smartlead_get_campaign_statistics` | read | Get campaign statistics |
| `smartlead_get_overall_analytics` | read | Get overall analytics |
| `smartlead_list_campaign_webhooks` | read | List campaign webhooks |
| `smartlead_list_campaign_leads` | read | List campaign leads |
| `smartlead_get_lead` | read | Get lead |
| `smartlead_get_lead_message_history` | read | Get lead message history |
| `smartlead_list_email_accounts` | read | List email accounts |
| `smartlead_get_email_account` | read | Get email account |
| `smartlead_list_campaign_email_accounts` | read | List campaign email accounts |
| `smartlead_list_clients` | read | List clients |
| `smartlead_create_campaign` | **write** | Create campaign (draft) |
| `smartlead_set_campaign_status` | **write** | Pause or stop campaign |
| `smartlead_pause_campaign_lead` | **write** | Pause lead in campaign |
| `smartlead_unsubscribe_lead_from_campaign` | **write** | Unsubscribe lead from campaign |
| `smartlead_usage_status` | meta | Usage status (free-tier meter) |
| `smartlead_request_feature` | meta | Request a missing feature |
| `smartlead_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `smartlead_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/smartlead/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `smartlead_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `smartlead_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `smartlead_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
