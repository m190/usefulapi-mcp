# JCC Payment Systems MCP by usefulapi

Use your [JCC Payment Systems](https://www.jcc.com.cy) account from Claude, Cursor, or any MCP client. Read gateway order statuses and rank declined or unresolved orders first while summarizing counts and amounts by currency. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://jcc-payment-systems.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://jcc-payment-systems.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http jcc-payment-systems https://jcc-payment-systems.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=jcc-payment-systems&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fjcc-payment-systems.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "jcc-payment-systems": {
      "url": "https://jcc-payment-systems.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your JCC Payment Systems credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/jcc-payment-systems/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **JCC merchant API username**, **JCC merchant API password** and an **existing JCC gateway order ID** (create an API user ending in -api in the JCC Merchant Portal; the order ID is used to verify the credentials). The server validates the username and password against that order and stores the credentials per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `jccpayments_get_order_status` | read | Get JCC order status |
| `jccpayments_order_status_report` | read | Summarize JCC order statuses |
| `jccpayments_usage_status` | meta | Usage status (free-tier meter) |
| `jccpayments_request_feature` | meta | Request a missing feature |
| `jccpayments_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `jccpayments_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/jcc-payment-systems/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `jccpayments_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `jccpayments_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `jccpayments_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
