# Directo MCP by usefulapi

Use your [Directo](https://www.directo.ee) account from Claude, Cursor, or any MCP client. Read customers, items, stock levels, sales orders, sales invoices and any other enabled Directo resource, with no write access. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://directo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://directo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http directo https://directo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=directo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdirecto.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "directo": {
      "url": "https://directo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Directo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/directo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Directo API key**, found in Directo → Settings → Integration on your employee card (SUPER rights needed). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `directo_get_api_description` | read | Get API description |
| `directo_list_customers` | read | List customers |
| `directo_list_items` | read | List items |
| `directo_list_orders` | read | List sales orders |
| `directo_list_invoices` | read | List sales invoices |
| `directo_list_stock_levels` | read | List stock levels |
| `directo_list_records` | read | List records of any resource |
| `directo_usage_status` | meta | Usage status (free-tier meter) |
| `directo_request_feature` | meta | Request a missing feature |
| `directo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `directo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/directo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `directo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `directo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `directo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
