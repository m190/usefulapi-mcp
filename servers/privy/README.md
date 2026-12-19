# Privy MCP by usefulapi

Use your [Privy](https://privy.io) account from Claude, Cursor, or any MCP client. Read the wallets, balances, transactions, users and policies of one app, without signing or changing anything. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://privy.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://privy.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http privy https://privy.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=privy&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fprivy.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "privy": {
      "url": "https://privy.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Privy credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/privy/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Privy app ID** and a **read-only app secret** (Privy Dashboard → App settings → Basics → API keys). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `privy_list_wallets` | read | List wallets |
| `privy_get_wallet` | read | Get a wallet |
| `privy_get_wallet_balance` | read | Get a wallet balance |
| `privy_get_wallet_transactions` | read | List wallet transactions |
| `privy_list_users` | read | List users |
| `privy_get_user` | read | Get a user |
| `privy_search_users` | read | Search users |
| `privy_get_user_by_email` | read | Find a user by email |
| `privy_get_user_by_wallet_address` | read | Find a user by wallet address |
| `privy_list_policies` | read | List policies |
| `privy_get_policy` | read | Get a policy |
| `privy_usage_status` | meta | Usage status (free-tier meter) |
| `privy_request_feature` | meta | Request a missing feature |
| `privy_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `privy_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/privy/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `privy_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `privy_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `privy_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
