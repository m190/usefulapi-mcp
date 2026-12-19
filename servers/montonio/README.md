# Montonio MCP by usefulapi

Use your [Montonio](https://montonio.com) account from Claude, Cursor, or any MCP client. Read enabled payment methods, order status, payout records, shipping carriers and shipment tracking details. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://montonio.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://montonio.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http montonio https://montonio.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=montonio&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmontonio.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "montonio": {
      "url": "https://montonio.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Montonio credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/montonio/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **API key environment**, **Montonio Access Key**, **Montonio Secret Key** and **Montonio Store UUID** (find the keys under Partner System → Stores → API Keys and the UUID in Partner System; match the environment to the keys). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `montonio_get_payment_methods` | read | Get enabled payment methods |
| `montonio_get_order` | read | Get an order |
| `montonio_list_payouts` | read | List store payouts |
| `montonio_list_carriers` | read | List shipping carriers |
| `montonio_get_shipment` | read | Get a shipment |
| `montonio_usage_status` | meta | Usage status (free-tier meter) |
| `montonio_request_feature` | meta | Request a missing feature |
| `montonio_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `montonio_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/montonio/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `montonio_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `montonio_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `montonio_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
