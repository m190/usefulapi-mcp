# Rentvine MCP by usefulapi

Use your [Rentvine](https://www.rentvine.com) account from Claude, Cursor, or any MCP client. Read properties, units, leases, tenants, owners, vendors, work orders, bills and ledger transactions. It cannot change data. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://rentvine.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://rentvine.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http rentvine https://rentvine.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=rentvine&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frentvine.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "rentvine": {
      "url": "https://rentvine.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Rentvine credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/rentvine/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Rentvine account subdomain** (acme for acme.rentvine.com), an **API access key** and an **API secret** (Settings → Users, Roles and API → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `rentvine_list_properties` | read | List properties |
| `rentvine_get_property` | read | Get property |
| `rentvine_list_units` | read | List units of a property |
| `rentvine_list_portfolios` | read | List portfolios |
| `rentvine_list_leases` | read | List leases |
| `rentvine_get_lease` | read | Get lease |
| `rentvine_list_tenants` | read | List tenants |
| `rentvine_get_tenant` | read | Get tenant |
| `rentvine_list_owners` | read | List owners |
| `rentvine_list_vendors` | read | List vendors |
| `rentvine_list_work_orders` | read | List work orders |
| `rentvine_get_work_order` | read | Get work order |
| `rentvine_list_work_order_statuses` | read | List work order statuses |
| `rentvine_list_accounts` | read | List chart of accounts |
| `rentvine_list_bank_accounts` | read | List bank accounts |
| `rentvine_list_bills` | read | List bills |
| `rentvine_get_bill` | read | Get bill |
| `rentvine_list_invoices` | read | List vendor invoices |
| `rentvine_search_transactions` | read | Search transactions |
| `rentvine_usage_status` | meta | Usage status (free-tier meter) |
| `rentvine_request_feature` | meta | Request a missing feature |
| `rentvine_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `rentvine_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/rentvine/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `rentvine_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `rentvine_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `rentvine_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
