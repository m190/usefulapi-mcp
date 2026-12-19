# dkPlus MCP by usefulapi

Use your [dkPlus](https://www.dkplus.is) account from Claude, Cursor, or any MCP client. List and search customers, list suppliers, products, sales invoices and ledger accounts, and report monthly sales. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://dkplus.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://dkplus.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http dkplus https://dkplus.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=dkplus&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdkplus.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "dkplus": {
      "url": "https://dkplus.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your dkPlus credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/dkplus/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **dkPlus API access token**, created in your dkPlus user settings; it has the permissions of that user. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `dkplus_list_customers` | read | List customers |
| `dkplus_search_customers` | read | Search customers |
| `dkplus_list_vendors` | read | List suppliers |
| `dkplus_list_products` | read | List products |
| `dkplus_list_sales_invoices` | read | List sales invoices |
| `dkplus_get_sales_invoice` | read | Get a sales invoice |
| `dkplus_general_ledger_accounts` | read | List general ledger accounts |
| `dkplus_sales_by_month_report` | read | Sales by month report |
| `dkplus_usage_status` | meta | Usage status (free-tier meter) |
| `dkplus_request_feature` | meta | Request a missing feature |
| `dkplus_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `dkplus_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/dkplus/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `dkplus_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `dkplus_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `dkplus_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
