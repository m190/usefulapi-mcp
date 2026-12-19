# SendPulse MCP by usefulapi

Use your [SendPulse](https://sendpulse.com) account from Claude, Cursor, or any MCP client. Read balance, mailing lists, campaign results, templates, senders and the blacklist, and create mailing lists or add addresses to the blacklist. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sendpulse.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sendpulse.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sendpulse https://sendpulse.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sendpulse&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsendpulse.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sendpulse": {
      "url": "https://sendpulse.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your SendPulse credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sendpulse/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **SendPulse API key** (Settings → API → API keys → Generate; the key must have no IP restriction). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sendpulse_get_account` | read | Get account |
| `sendpulse_get_balance` | read | Get balance |
| `sendpulse_get_balance_by_currency` | read | Get balance by currency |
| `sendpulse_list_mailing_lists` | read | List mailing lists |
| `sendpulse_get_mailing_list` | read | Get mailing list |
| `sendpulse_get_mailing_list_variables` | read | Get mailing list variables |
| `sendpulse_count_mailing_list_contacts` | read | Count mailing list contacts |
| `sendpulse_list_mailing_list_contacts` | read | List mailing list contacts |
| `sendpulse_list_mailing_list_campaigns` | read | List campaigns for a mailing list |
| `sendpulse_list_campaigns` | read | List campaigns |
| `sendpulse_get_campaign` | read | Get campaign |
| `sendpulse_get_campaign_countries` | read | Get campaign opens by country |
| `sendpulse_get_campaign_referrals` | read | Get campaign link clicks |
| `sendpulse_list_templates` | read | List templates |
| `sendpulse_get_template` | read | Get template |
| `sendpulse_list_senders` | read | List senders |
| `sendpulse_get_email_info` | read | Get email info |
| `sendpulse_get_email_stats` | read | Get email campaign stats |
| `sendpulse_get_email_details` | read | Get email details |
| `sendpulse_list_blacklist` | read | List blacklist |
| `sendpulse_list_tags` | read | List tags |
| `sendpulse_create_mailing_list` | **write** | Create mailing list |
| `sendpulse_add_to_blacklist` | **write** | Add to blacklist |
| `sendpulse_usage_status` | meta | Usage status (free-tier meter) |
| `sendpulse_request_feature` | meta | Request a missing feature |
| `sendpulse_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sendpulse_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sendpulse/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sendpulse_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sendpulse_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sendpulse_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
