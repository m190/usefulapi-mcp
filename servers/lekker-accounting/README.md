# Lekker Accounting MCP by usefulapi

Use your [Lekker Accounting](https://lekkeraccounting.com) account from Claude, Cursor, or any MCP client. Read invoices, clients, expenses and payments, add or update clients, and add expenses. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://lekker-accounting.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://lekker-accounting.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http lekker-accounting https://lekker-accounting.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=lekker-accounting&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Flekker-accounting.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "lekker-accounting": {
      "url": "https://lekker-accounting.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Lekker Accounting credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/lekker-accounting/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Lekker Accounting personal access token** (Lekker Accounting → Settings → Claude; choose read only to block record changes). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `lekkeraccounting_whoami` | read | Show the connected workspace |
| `lekkeraccounting_list_clients` | read | List clients |
| `lekkeraccounting_get_client` | read | Get a client |
| `lekkeraccounting_create_client` | **write** | Create a client (write) |
| `lekkeraccounting_update_client` | **write** | Update a client (write) |
| `lekkeraccounting_list_products` | read | List products |
| `lekkeraccounting_list_invoices` | read | List invoices |
| `lekkeraccounting_get_invoice` | read | Get an invoice |
| `lekkeraccounting_list_quotes` | read | List quotes |
| `lekkeraccounting_list_payments` | read | List payments |
| `lekkeraccounting_list_purchase_orders` | read | List purchase orders |
| `lekkeraccounting_list_expenses` | read | List expenses |
| `lekkeraccounting_get_expense` | read | Get an expense |
| `lekkeraccounting_create_expense` | **write** | Create an expense (write) |
| `lekkeraccounting_list_currencies` | read | List currencies |
| `lekkeraccounting_list_expense_categories` | read | List expense categories |
| `lekkeraccounting_list_banking_details` | read | List banking details |
| `lekkeraccounting_usage_status` | meta | Usage status (free-tier meter) |
| `lekkeraccounting_request_feature` | meta | Request a missing feature |
| `lekkeraccounting_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `lekkeraccounting_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/lekker-accounting/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `lekkeraccounting_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `lekkeraccounting_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `lekkeraccounting_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
