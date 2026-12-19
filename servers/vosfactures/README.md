# VosFactures MCP by usefulapi

Use your [VosFactures](https://vosfactures.fr) account from Claude, Cursor, or any MCP client. Read invoices, clients, products, stock, payments and reminders, and create or update clients. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://vosfactures.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://vosfactures.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http vosfactures https://vosfactures.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=vosfactures&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fvosfactures.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "vosfactures": {
      "url": "https://vosfactures.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your VosFactures credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/vosfactures/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **account subdomain** (the part before .vosfactures.fr) and a **VosFactures API code** (Paramètres → Paramètres du compte → Intégration). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `vosfactures_list_invoices` | read | List invoices |
| `vosfactures_get_invoice` | read | Get an invoice |
| `vosfactures_list_clients` | read | List clients |
| `vosfactures_get_client` | read | Get a client |
| `vosfactures_list_products` | read | List products |
| `vosfactures_get_product` | read | Get a product |
| `vosfactures_list_warehouses` | read | List warehouses |
| `vosfactures_list_payments` | read | List payments |
| `vosfactures_list_recurrings` | read | List recurring invoices |
| `vosfactures_get_reminders_report` | read | Get reminders report |
| `vosfactures_list_departments` | read | List seller departments |
| `vosfactures_get_account` | read | Get account details |
| `vosfactures_create_client` | **write** | Create a client |
| `vosfactures_update_client` | **write** | Update a client |
| `vosfactures_usage_status` | meta | Usage status (free-tier meter) |
| `vosfactures_request_feature` | meta | Request a missing feature |
| `vosfactures_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `vosfactures_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/vosfactures/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `vosfactures_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `vosfactures_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `vosfactures_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
