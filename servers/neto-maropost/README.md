# Neto by Maropost MCP by usefulapi

Use your [Neto by Maropost](https://www.maropost.com) account from Claude, Cursor, or any MCP client. Read orders, products and customer records from one Neto store, and count orders by status or month. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://neto-maropost.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://neto-maropost.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http neto-maropost https://neto-maropost.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=neto-maropost&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fneto-maropost.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "neto-maropost": {
      "url": "https://neto-maropost.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Neto by Maropost credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/neto-maropost/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **store host** (for example www.example.com.au), an **API staff username** and a **user-based API key**, created for an API user in the Neto control panel. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `netomaropost_list_orders` | read | List orders |
| `netomaropost_get_order` | read | Get an order |
| `netomaropost_list_products` | read | List products |
| `netomaropost_search_customers` | read | Search customers |
| `netomaropost_sales_activity_report` | read | Sales activity report |
| `netomaropost_usage_status` | meta | Usage status (free-tier meter) |
| `netomaropost_request_feature` | meta | Request a missing feature |
| `netomaropost_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `netomaropost_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/neto-maropost/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `netomaropost_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `netomaropost_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `netomaropost_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
