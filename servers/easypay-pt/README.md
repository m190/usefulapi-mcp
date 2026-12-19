# Easypay MCP by usefulapi

Use your [Easypay](https://www.easypay.pt) account from Claude, Cursor, or any MCP client. Read single payment records and ledger report entries. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://easypay-pt.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://easypay-pt.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http easypay-pt https://easypay-pt.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=easypay-pt&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Feasypay-pt.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "easypay-pt": {
      "url": "https://easypay-pt.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Easypay credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/easypay-pt/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **Easypay Account ID**, **Easypay API Key**, and **Environment** (from the Easypay Backoffice; choose Production or Sandbox to match your credentials). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `easypaypt_list_single_payments` | read | List single payments |
| `easypaypt_get_single_payment` | read | Get single payment |
| `easypaypt_get_ledger_report` | read | Get ledger report page |
| `easypaypt_usage_status` | meta | Usage status (free-tier meter) |
| `easypaypt_request_feature` | meta | Request a missing feature |
| `easypaypt_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `easypaypt_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/easypay-pt/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `easypaypt_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `easypaypt_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `easypaypt_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
