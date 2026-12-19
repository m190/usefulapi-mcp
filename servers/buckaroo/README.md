# Buckaroo MCP by usefulapi

Use your [Buckaroo](https://www.buckaroo.nl) account from Claude, Cursor, or any MCP client. Read transactions, payouts, invoices and merchant account balances. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://buckaroo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://buckaroo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http buckaroo https://buckaroo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=buckaroo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbuckaroo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "buckaroo": {
      "url": "https://buckaroo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Buckaroo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/buckaroo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Buckaroo API key** (create or manage keys in My Buckaroo). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `buckaroo_get_merchant` | read | Get merchant details |
| `buckaroo_list_accounts` | read | List merchant accounts |
| `buckaroo_search_transactions` | read | Search transactions |
| `buckaroo_get_transaction` | read | Get a transaction |
| `buckaroo_search_payouts` | read | Search payouts |
| `buckaroo_get_payout` | read | Get a payout |
| `buckaroo_search_invoices` | read | Search invoices |
| `buckaroo_usage_status` | meta | Usage status (free-tier meter) |
| `buckaroo_request_feature` | meta | Request a missing feature |
| `buckaroo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `buckaroo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/buckaroo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `buckaroo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `buckaroo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `buckaroo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
