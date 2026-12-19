# Payday MCP by usefulapi

Use your [Payday](https://payday.is) account from Claude, Cursor, or any MCP client. Read customers, invoices, and monthly invoice activity. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://payday-is.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://payday-is.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http payday-is https://payday-is.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=payday-is&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpayday-is.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "payday-is": {
      "url": "https://payday-is.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Payday credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/payday-is/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Payday API client ID** and **Payday API client secret** (create an API client in Payday Company Settings). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `paydayis_get_me` | read | Get connected Payday user |
| `paydayis_list_customers` | read | List Payday customers |
| `paydayis_get_customer` | read | Get a Payday customer |
| `paydayis_list_invoices` | read | List Payday invoices |
| `paydayis_get_invoice` | read | Get a Payday invoice |
| `paydayis_invoice_activity_report` | read | Invoice activity report |
| `paydayis_usage_status` | meta | Usage status (free-tier meter) |
| `paydayis_request_feature` | meta | Request a missing feature |
| `paydayis_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `paydayis_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/payday-is/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `paydayis_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `paydayis_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `paydayis_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
