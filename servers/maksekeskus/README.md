# Maksekeskus MCP by usefulapi

Use your [Maksekeskus](https://maksekeskus.ee) account from Claude, Cursor, or any MCP client. Read shop settings, payment methods, transactions, refunds, statements and service fee records. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://maksekeskus.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://maksekeskus.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http maksekeskus https://maksekeskus.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=maksekeskus&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmaksekeskus.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "maksekeskus": {
      "url": "https://maksekeskus.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Maksekeskus credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/maksekeskus/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Environment**, **Shop ID** and **Secret Key** (from Merchant Portal → Settings → API for the matching Live or Test environment). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `maksekeskus_get_shop_configuration` | read | Get shop configuration |
| `maksekeskus_get_payment_methods` | read | List payment methods |
| `maksekeskus_list_transactions` | read | List transactions |
| `maksekeskus_get_transaction` | read | Get a transaction |
| `maksekeskus_list_refunds` | read | List refunds |
| `maksekeskus_get_refund` | read | Get a refund |
| `maksekeskus_get_account_statements` | read | List account statements |
| `maksekeskus_list_fees` | read | List service fees |
| `maksekeskus_transaction_report` | read | Transaction status report |
| `maksekeskus_usage_status` | meta | Usage status (free-tier meter) |
| `maksekeskus_request_feature` | meta | Request a missing feature |
| `maksekeskus_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `maksekeskus_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/maksekeskus/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `maksekeskus_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `maksekeskus_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `maksekeskus_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
