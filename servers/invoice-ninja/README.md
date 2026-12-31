# Invoice Ninja MCP by usefulapi

Use [Invoice Ninja](https://invoiceninja.com) from Claude, Cursor, or any MCP client — read and create clients, invoices, quotes, expenses, tasks and projects, convert quotes, and email invoices.
Hosted, no local install: connect with your own Invoice Ninja credentials.

**Live endpoint:** `https://invoice-ninja.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/invoice-ninja

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://invoice-ninja.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http invoice-ninja https://invoice-ninja.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=invoice-ninja&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Finvoice-ninja.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "invoice-ninja": {
      "url": "https://invoice-ninja.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Invoice Ninja credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/invoice-ninja/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Invoice Ninja API token** (Settings → Account Management → Integrations → API tokens), plus your instance URL if you self-host.
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `invoiceninja_list_clients` | read | List clients |
| `invoiceninja_get_client` | read | Get one client |
| `invoiceninja_list_invoices` | read | List invoices |
| `invoiceninja_get_invoice` | read | Get one invoice |
| `invoiceninja_list_quotes` | read | List quotes |
| `invoiceninja_get_quote` | read | Get one quote |
| `invoiceninja_list_products` | read | List products |
| `invoiceninja_list_payments` | read | List payments |
| `invoiceninja_list_expenses` | read | List expenses |
| `invoiceninja_list_vendors` | read | List vendors |
| `invoiceninja_list_tasks` | read | List tasks |
| `invoiceninja_list_projects` | read | List projects |
| `invoiceninja_list_recurring_invoices` | read | List recurring invoices |
| `invoiceninja_create_client` | **write** | Create a client |
| `invoiceninja_update_client` | **write** | Update a client |
| `invoiceninja_create_invoice` | **write** | Create an invoice |
| `invoiceninja_update_invoice` | **write** | Update an invoice |
| `invoiceninja_mark_invoice_sent` | **write** | Mark an invoice sent |
| `invoiceninja_email_invoice` | **write** | Email an invoice to the client |
| `invoiceninja_create_quote` | **write** | Create a quote |
| `invoiceninja_convert_quote_to_invoice` | **write** | Convert a quote to an invoice |
| `invoiceninja_create_expense` | **write** | Create an expense |
| `invoiceninja_create_task` | **write** | Create a task / log time |
| `invoiceninja_create_project` | **write** | Create a project |
| `invoiceninja_get_task` | read | Get one task |
| `invoiceninja_get_project` | read | Get one project |
| `invoiceninja_get_expense` | read | Get one expense |
| `invoiceninja_get_vendor` | read | Get one vendor |
| `invoiceninja_get_product` | read | Get one product |
| `invoiceninja_get_payment` | read | Get one payment |
| `invoiceninja_get_recurring_invoice` | read | Get one recurring invoice |
| `invoiceninja_list_credits` | read | List credits |
| `invoiceninja_get_credit` | read | Get one credit |
| `invoiceninja_update_quote` | **write** | Update a quote |
| `invoiceninja_create_product` | **write** | Create a product |
| `invoiceninja_update_product` | **write** | Update a product |
| `invoiceninja_update_task` | **write** | Update a task |
| `invoiceninja_create_vendor` | **write** | Create a vendor |
| `invoiceninja_usage_status` | meta | Usage status (free-tier meter) |
| `invoiceninja_request_feature` | meta | Request a missing feature |
| `invoiceninja_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `invoiceninja_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/invoice-ninja/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `invoiceninja_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `invoiceninja_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `invoiceninja_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Invoice Ninja.
