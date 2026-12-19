# Tpay MCP by usefulapi

Use your [Tpay](https://tpay.com) account from Claude, Cursor, or any MCP client. Read transactions, refunds and payment channels, and summarize transaction totals. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://tpay.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://tpay.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http tpay https://tpay.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=tpay&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftpay.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "tpay": {
      "url": "https://tpay.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Tpay credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/tpay/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Tpay Open API client ID** and **client secret**, created in Merchant Panel → Integration → API → Open API Keys, and the **Environment** (Production or Sandbox). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `tpay_list_transactions` | read | List Tpay transactions |
| `tpay_get_transaction` | read | Get a Tpay transaction |
| `tpay_list_transaction_refunds` | read | List refunds for a transaction |
| `tpay_list_refunds` | read | List Tpay refunds |
| `tpay_get_refund` | read | Get a Tpay refund |
| `tpay_list_payment_channels` | read | List available Tpay payment channels |
| `tpay_transaction_report` | read | Summarize Tpay transactions |
| `tpay_usage_status` | meta | Usage status (free-tier meter) |
| `tpay_request_feature` | meta | Request a missing feature |
| `tpay_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `tpay_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/tpay/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `tpay_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `tpay_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `tpay_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
