# Tolt MCP by usefulapi

Use your [Tolt](https://tolt.com) account from Claude, Cursor, or any MCP client. Read affiliate programs, commissions, payouts and reports, and approve or reject affiliates. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://tolt.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://tolt.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http tolt https://tolt.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=tolt&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftolt.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "tolt": {
      "url": "https://tolt.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Tolt credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/tolt/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Tolt API key** (Tolt → Settings → Integrations → Tolt API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `tolt_list_programs` | read | List programs |
| `tolt_get_program` | read | Get a program |
| `tolt_list_partners` | read | List partners |
| `tolt_get_partner` | read | Get a partner |
| `tolt_list_customers` | read | List customers |
| `tolt_get_customer` | read | Get a customer |
| `tolt_list_commissions` | read | List commissions |
| `tolt_get_commission` | read | Get a commission |
| `tolt_list_transactions` | read | List transactions |
| `tolt_get_transaction` | read | Get a transaction |
| `tolt_list_payouts` | read | List payouts |
| `tolt_get_payout` | read | Get a payout |
| `tolt_list_links` | read | List referral links |
| `tolt_list_groups` | read | List partner groups |
| `tolt_get_overview_report` | read | Get the overview report |
| `tolt_get_timeseries_report` | read | Get the revenue timeseries |
| `tolt_get_partner_leaderboard` | read | Get the partner leaderboard |
| `tolt_approve_partner` | **write** | Approve a partner |
| `tolt_reject_partner` | **write** | Reject a partner |
| `tolt_approve_commission` | **write** | Approve a commission |
| `tolt_decline_commission` | **write** | Decline a commission |
| `tolt_usage_status` | meta | Usage status (free-tier meter) |
| `tolt_request_feature` | meta | Request a missing feature |
| `tolt_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `tolt_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/tolt/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `tolt_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `tolt_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `tolt_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
