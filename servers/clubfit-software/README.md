# Clubfit Software MCP by usefulapi

Use your [Clubfit Software](https://clubfit.com.au) account from Claude, Cursor, or any MCP client. Read members, class attendance, visits, payments, prospects, disbursements and debt collection. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://clubfit-software.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://clubfit-software.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http clubfit-software https://clubfit-software.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=clubfit-software&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fclubfit-software.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "clubfit-software": {
      "url": "https://clubfit-software.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Clubfit Software credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/clubfit-software/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Clubfit API username** and **Clubfit API password** (both from Clubfit support) and the **Club API key** of your club (`x-api-key`, one per club, also from Clubfit support). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `clubfit_list_members` | read | List members |
| `clubfit_list_class_attendance` | read | List class attendance |
| `clubfit_list_visits` | read | List member visits |
| `clubfit_list_payment_history` | read | List member payments |
| `clubfit_list_pos_transactions` | read | List POS transactions |
| `clubfit_list_prospects` | read | List prospects |
| `clubfit_list_disbursements` | read | List gym disbursements |
| `clubfit_list_debt_collection` | read | List debt collection |
| `clubfit_usage_status` | meta | Usage status (free-tier meter) |
| `clubfit_request_feature` | meta | Request a missing feature |
| `clubfit_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `clubfit_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/clubfit-software/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `clubfit_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `clubfit_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `clubfit_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
