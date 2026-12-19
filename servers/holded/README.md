# Holded MCP by usefulapi

Use your [Holded](https://www.holded.com) account from Claude,
Cursor, or any MCP client. Read invoices, purchases, contacts, products, ledger entries and projects. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://holded.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://holded.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http holded https://holded.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=holded&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fholded.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "holded": {
      "url": "https://holded.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Holded credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/holded/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Holded API key** (Holded → Settings → API → Generate new key, with the account:info.read scope). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `holded_get_account` | read | Get account information |
| `holded_list_invoices` | read | List invoices |
| `holded_get_invoice` | read | Get an invoice |
| `holded_list_estimates` | read | List estimates |
| `holded_list_sales_orders` | read | List sales orders |
| `holded_list_purchases` | read | List purchases |
| `holded_list_purchase_orders` | read | List purchase orders |
| `holded_list_contacts` | read | List contacts |
| `holded_get_contact` | read | Get a contact |
| `holded_list_products` | read | List products |
| `holded_get_product` | read | Get a product |
| `holded_list_warehouses` | read | List warehouses |
| `holded_list_bank_accounts` | read | List bank accounts |
| `holded_list_ledger_entries` | read | List ledger entries |
| `holded_list_chart_of_accounts` | read | List chart of accounts |
| `holded_list_taxes` | read | List taxes |
| `holded_list_projects` | read | List projects |
| `holded_list_tasks` | read | List tasks |
| `holded_list_employees` | read | List employees |
| `holded_create_contact` | **write** | Create a contact |
| `holded_usage_status` | meta | Usage status (free-tier meter) |
| `holded_request_feature` | meta | Request a missing feature |
| `holded_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `holded_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/holded/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `holded_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `holded_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `holded_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
