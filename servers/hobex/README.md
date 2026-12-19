# hobex MCP by usefulapi

Use your [hobex](https://www.hobex.at) account from Claude, Cursor, or any MCP client. It can read PayByLink records and the payment orders processed through each link. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://hobex.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hobex.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hobex https://hobex.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hobex&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhobex.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hobex": {
      "url": "https://hobex.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your hobex credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hobex/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **merchant API username**, **merchant API password** (issued by hobex integration specialists), and **PayByLink ID** (from your merchant account). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hobex_get_payment_link` | read | Get a PayByLink payment link |
| `hobex_list_link_orders` | read | List orders for a PayByLink |
| `hobex_usage_status` | meta | Usage status (free-tier meter) |
| `hobex_request_feature` | meta | Request a missing feature |
| `hobex_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hobex_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hobex/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hobex_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hobex_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hobex_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
