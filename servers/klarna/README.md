# Klarna MCP by usefulapi

Use your [Klarna](https://www.klarna.com) account from Claude, Cursor, or any MCP client. Read orders, captures, and refunds. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://klarna.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://klarna.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http klarna https://klarna.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=klarna&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fklarna.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "klarna": {
      "url": "https://klarna.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Klarna credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/klarna/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Klarna merchant API key** (create it in Klarna Merchant Portal → Settings → Klarna API keys), an **Existing Klarna order id** from your order records in the Klarna Merchant Portal for the access check, and the matching **API environment** and **API region**. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `klarna_get_order` | read | Get a Klarna order |
| `klarna_list_order_captures` | read | List captures for a Klarna order |
| `klarna_get_capture` | read | Get a Klarna capture |
| `klarna_get_refund` | read | Get a Klarna refund |
| `klarna_usage_status` | meta | Usage status (free-tier meter) |
| `klarna_request_feature` | meta | Request a missing feature |
| `klarna_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `klarna_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/klarna/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `klarna_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `klarna_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `klarna_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
