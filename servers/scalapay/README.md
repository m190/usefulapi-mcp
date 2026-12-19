# Scalapay MCP by usefulapi

Use your [Scalapay](https://www.scalapay.com) account from Claude, Cursor, or any MCP client. Read reported order records, payout summaries, and the orders associated with a payout. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://scalapay.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://scalapay.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http scalapay https://scalapay.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=scalapay&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fscalapay.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "scalapay": {
      "url": "https://scalapay.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Scalapay credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/scalapay/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Scalapay merchant API key** from the Developer section of your Merchant Portal and select the matching **API environment** (Sandbox or Production). Your merchant account must already be activated. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `scalapay_list_orders` | read | List reported orders |
| `scalapay_list_payouts` | read | List payouts |
| `scalapay_list_payout_orders` | read | List orders in a payout |
| `scalapay_usage_status` | meta | Usage status (free-tier meter) |
| `scalapay_request_feature` | meta | Request a missing feature |
| `scalapay_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `scalapay_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/scalapay/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `scalapay_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `scalapay_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `scalapay_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
