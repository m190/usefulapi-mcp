# Givebutter MCP by usefulapi

Use your [Givebutter](https://www.givebutter.com) account from Claude, Cursor, or any MCP client. Read campaigns, transactions, donors, funds, pledges, payouts and event tickets. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://givebutter.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://givebutter.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http givebutter https://givebutter.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=givebutter&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fgivebutter.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "givebutter": {
      "url": "https://givebutter.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Givebutter credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/givebutter/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Givebutter API key** (Givebutter → Settings → Integrations → API Keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `givebutter_list_campaigns` | read | List campaigns |
| `givebutter_get_campaign` | read | Get a campaign |
| `givebutter_list_campaign_members` | read | List campaign members |
| `givebutter_list_campaign_teams` | read | List campaign teams |
| `givebutter_list_campaign_tickets` | read | List campaign tickets |
| `givebutter_list_contacts` | read | List contacts |
| `givebutter_get_contact` | read | Get a contact |
| `givebutter_list_transactions` | read | List transactions |
| `givebutter_get_transaction` | read | Get a transaction |
| `givebutter_list_funds` | read | List funds |
| `givebutter_get_fund` | read | Get a fund |
| `givebutter_list_pledges` | read | List pledges |
| `givebutter_get_pledge` | read | Get a pledge |
| `givebutter_list_payouts` | read | List payouts |
| `givebutter_get_payout` | read | Get a payout |
| `givebutter_list_recurring_plans` | read | List recurring plans |
| `givebutter_list_households` | read | List households |
| `givebutter_get_household` | read | Get a household |
| `givebutter_list_tickets` | read | List tickets |
| `givebutter_get_ticket` | read | Get a ticket |
| `givebutter_list_messages` | read | List messages |
| `givebutter_get_message` | read | Get a message |
| `givebutter_list_webhooks` | read | List webhooks |
| `givebutter_usage_status` | meta | Usage status (free-tier meter) |
| `givebutter_request_feature` | meta | Request a missing feature |
| `givebutter_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `givebutter_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/givebutter/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `givebutter_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `givebutter_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `givebutter_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
