# Regla MCP by usefulapi

Use your [Regla](https://www.regla.is) account from Claude, Cursor, or any MCP client. Read account keys, transactions, balances, customers, products and invoice headers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://regla-is.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://regla-is.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http regla-is https://regla-is.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=regla-is&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fregla-is.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "regla-is": {
      "url": "https://regla-is.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Regla credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/regla-is/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Regla API key** (Management → Company → create an API key; the REST API add-on must be enabled for your account). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `reglais_search_account_keys` | read | Search account keys |
| `reglais_list_transactions` | read | List accounting transactions |
| `reglais_get_balance_at_date` | read | Get balance at date |
| `reglais_list_customers` | read | List customers |
| `reglais_list_products` | read | List products |
| `reglais_search_invoices` | read | Search invoices |
| `reglais_usage_status` | meta | Usage status (free-tier meter) |
| `reglais_request_feature` | meta | Request a missing feature |
| `reglais_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `reglais_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/regla-is/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `reglais_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `reglais_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `reglais_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
