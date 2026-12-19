# Axonaut MCP by usefulapi

Use your [Axonaut](https://axonaut.com) account from Claude, Cursor, or any MCP client. Read companies, invoices, quotations, opportunities and support tickets, and create companies, contacts and events. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://axonaut.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://axonaut.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http axonaut https://axonaut.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=axonaut&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Faxonaut.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "axonaut": {
      "url": "https://axonaut.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Axonaut credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/axonaut/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Axonaut API key**, copied from `axonaut.com/utilities/api` (the API v2 tab). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `axonaut_get_me` | read | Get current user and account |
| `axonaut_list_companies` | read | List companies |
| `axonaut_get_company` | read | Get a company |
| `axonaut_list_employees` | read | List employees (contacts) |
| `axonaut_get_employee` | read | Get an employee (contact) |
| `axonaut_list_invoices` | read | List invoices |
| `axonaut_get_invoice` | read | Get an invoice |
| `axonaut_list_invoice_payments` | read | List invoice payments |
| `axonaut_list_quotations` | read | List quotations |
| `axonaut_get_quotation` | read | Get a quotation |
| `axonaut_list_opportunities` | read | List opportunities |
| `axonaut_get_opportunity` | read | Get an opportunity |
| `axonaut_list_products` | read | List products and services |
| `axonaut_list_projects` | read | List projects |
| `axonaut_list_tasks` | read | List tasks |
| `axonaut_list_tickets` | read | List support tickets |
| `axonaut_get_ticket` | read | Get a support ticket |
| `axonaut_list_expenses` | read | List expenses |
| `axonaut_list_events` | read | List events |
| `axonaut_list_timetrackings` | read | List time entries |
| `axonaut_create_company` | **write** | Create a company |
| `axonaut_update_company` | **write** | Update a company |
| `axonaut_create_employee` | **write** | Create an employee (contact) |
| `axonaut_create_opportunity` | **write** | Create an opportunity |
| `axonaut_mark_opportunity_won` | **write** | Mark an opportunity as won |
| `axonaut_create_event` | **write** | Log an event |
| `axonaut_add_ticket_comment` | **write** | Add a comment to a support ticket |
| `axonaut_usage_status` | meta | Usage status (free-tier meter) |
| `axonaut_request_feature` | meta | Request a missing feature |
| `axonaut_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `axonaut_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/axonaut/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `axonaut_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `axonaut_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `axonaut_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
