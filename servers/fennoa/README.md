# Fennoa MCP by usefulapi

Use your [Fennoa](https://fennoa.com) account from Claude, Cursor, or any MCP client. Read accounting periods, ledger entries, VAT codes, closing dates and budgets. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://fennoa.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://fennoa.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http fennoa https://fennoa.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=fennoa&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffennoa.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "fennoa": {
      "url": "https://fennoa.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Fennoa credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/fennoa/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Fennoa API user** and **Fennoa API key** (create an API user in the Fennoa company, then copy both values when shown). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `fennoa_list_periods` | read | List accounting periods |
| `fennoa_list_accounts` | read | List ledger accounts |
| `fennoa_list_vat_codes` | read | List VAT codes |
| `fennoa_get_ledger` | read | Get general ledger entries |
| `fennoa_get_opening_balances` | read | Get opening balances |
| `fennoa_get_locking_periods` | read | Get period closing dates |
| `fennoa_list_budgets` | read | List budgets |
| `fennoa_usage_status` | meta | Usage status (free-tier meter) |
| `fennoa_request_feature` | meta | Request a missing feature |
| `fennoa_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `fennoa_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/fennoa/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `fennoa_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `fennoa_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `fennoa_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
