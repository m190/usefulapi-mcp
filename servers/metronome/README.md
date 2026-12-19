# Metronome MCP by usefulapi

Use your [Metronome](https://metronome.com) account from Claude, Cursor, or any MCP client. Read customers, contracts, balances, invoices, usage and billable metrics, and send usage events, which bill the customer. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://metronome.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://metronome.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http metronome https://metronome.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=metronome&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmetronome.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "metronome": {
      "url": "https://metronome.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Metronome credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/metronome/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Metronome API token**, created in Metronome under **Developer → API tokens → + Add**; copy it before you close the dialog. A sandbox token reads sandbox data only. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `metronome_list_customers` | read | List customers |
| `metronome_get_customer` | read | Get a customer |
| `metronome_list_contracts` | read | List contracts |
| `metronome_get_contract` | read | Get a contract |
| `metronome_list_customer_balances` | read | List customer balances |
| `metronome_get_net_balance` | read | Get net balance |
| `metronome_list_invoices` | read | List invoices |
| `metronome_get_invoice` | read | Get an invoice |
| `metronome_get_usage` | read | Get usage |
| `metronome_list_billable_metrics` | read | List billable metrics |
| `metronome_list_customer_alerts` | read | List customer alerts |
| `metronome_list_products` | read | List products |
| `metronome_list_credit_types` | read | List credit types |
| `metronome_ingest_events` | **write** | Send usage events |
| `metronome_usage_status` | meta | Usage status (free-tier meter) |
| `metronome_request_feature` | meta | Request a missing feature |
| `metronome_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `metronome_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/metronome/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `metronome_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `metronome_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `metronome_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
