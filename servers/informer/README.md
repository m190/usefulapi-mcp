# Informer MCP by usefulapi

Use your [Informer](https://www.informer.eu) account from Claude, Cursor, or any MCP client. Read relations, sales and purchase invoices, ledger accounts and financial reports, and create a relation. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://informer.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://informer.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http informer https://informer.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=informer&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Finformer.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "informer": {
      "url": "https://informer.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Informer credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/informer/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Informer API key** (create it under Settings → API keys) and **Administration security code** (in company settings). The account needs an eligible paid plan, and the key’s optional IP restriction must allow the hosted service’s egress. The server validates the credentials and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `informer_get_administration` | read | Get administration |
| `informer_list_relations` | read | List relations |
| `informer_get_relation` | read | Get relation |
| `informer_create_relation` | **write** | Create relation |
| `informer_list_sales_invoices` | read | List sales invoices |
| `informer_get_sales_invoice` | read | Get sales invoice |
| `informer_list_purchase_invoices` | read | List purchase invoices |
| `informer_get_purchase_invoice` | read | Get purchase invoice |
| `informer_get_balance_sheet` | read | Get balance sheet |
| `informer_get_profit_and_loss` | read | Get profit and loss |
| `informer_list_products` | read | List products |
| `informer_list_ledger_accounts` | read | List ledger accounts |
| `informer_usage_status` | meta | Usage status (free-tier meter) |
| `informer_request_feature` | meta | Request a missing feature |
| `informer_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `informer_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/informer/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `informer_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `informer_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `informer_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
