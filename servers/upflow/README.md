# Upflow MCP by usefulapi

Use your [Upflow](https://www.upflow.io) account from Claude, Cursor, or any MCP client. Read-only access to customers, invoices, payments, credit notes, refunds and collection actions. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://upflow.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://upflow.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http upflow https://upflow.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=upflow&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fupflow.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "upflow": {
      "url": "https://upflow.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Upflow credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/upflow/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Upflow API key** and **API secret** (Organization settings → Apps → API in Upflow). One pair covers one organization. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `upflow_list_customers` | read | List customers |
| `upflow_get_customer` | read | Get a customer |
| `upflow_list_customer_contacts` | read | List customer contacts |
| `upflow_list_customer_account_managers` | read | List customer account managers |
| `upflow_list_invoices` | read | List invoices |
| `upflow_get_invoice` | read | Get an invoice |
| `upflow_list_payments` | read | List payments |
| `upflow_get_payment` | read | Get a payment |
| `upflow_list_credit_notes` | read | List credit notes |
| `upflow_get_credit_note` | read | Get a credit note |
| `upflow_list_refunds` | read | List refunds |
| `upflow_get_refund` | read | Get a refund |
| `upflow_list_actions` | read | List collection actions |
| `upflow_list_notes` | read | List notes |
| `upflow_list_dunning_plans` | read | List dunning plans |
| `upflow_list_users` | read | List users |
| `upflow_list_bank_accounts` | read | List bank accounts |
| `upflow_list_custom_fields` | read | List custom fields |
| `upflow_usage_status` | meta | Usage status (free-tier meter) |
| `upflow_request_feature` | meta | Request a missing feature |
| `upflow_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `upflow_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/upflow/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `upflow_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `upflow_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `upflow_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
