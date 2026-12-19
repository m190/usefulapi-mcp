# freee MCP by usefulapi

Use your [freee](https://www.freee.co.jp) account from Claude, Cursor, or any MCP client. It reads deals, invoices, manual journals, bank statement lines and reports, and it creates partners and deals when you ask. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://freee.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://freee.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http freee https://freee.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=freee&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffreee.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "freee": {
      "url": "https://freee.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you enter your own freee app's client ID and secret, then sign in with your freee account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/freee/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **client ID** and **client secret** of a private app that you create in your freee company at app.secure.freee.co.jp/developers/applications, with the callback URL https://freee.usefulapi.io/callback. Then you sign in to freee and approve access. The server validates the app and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `freee_list_companies` | read | List companies |
| `freee_get_current_user` | read | Get the signed-in user |
| `freee_list_users` | read | List company users |
| `freee_list_account_items` | read | List account items |
| `freee_list_tax_codes` | read | List tax codes |
| `freee_list_partners` | read | List partners |
| `freee_get_partner` | read | Get a partner |
| `freee_list_items` | read | List items |
| `freee_list_sections` | read | List sections |
| `freee_list_tags` | read | List memo tags |
| `freee_list_walletables` | read | List bank accounts and wallets |
| `freee_list_deals` | read | List deals |
| `freee_get_deal` | read | Get a deal |
| `freee_list_invoices` | read | List invoices |
| `freee_list_manual_journals` | read | List manual journals |
| `freee_list_wallet_statements` | read | List bank statement lines |
| `freee_get_balance_sheet` | read | Get the balance sheet |
| `freee_get_profit_and_loss` | read | Get the profit and loss statement |
| `freee_create_partner` | **write** | Create a partner |
| `freee_create_deal` | **write** | Create a deal |
| `freee_usage_status` | meta | Usage status (free-tier meter) |
| `freee_request_feature` | meta | Request a missing feature |
| `freee_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `freee_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/freee/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `freee_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `freee_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `freee_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
