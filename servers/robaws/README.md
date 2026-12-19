# Robaws MCP by usefulapi

Use your [Robaws](https://robaws.com) account from Claude, Cursor, or any MCP client. Read clients, offers, work orders, invoices, projects, articles and suppliers, and create clients or leads. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://robaws.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://robaws.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http robaws https://robaws.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=robaws&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frobaws.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "robaws": {
      "url": "https://robaws.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Robaws credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/robaws/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Robaws API access key** and **Robaws API secret** (profile page of an API-only Robaws user). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `robaws_whoami` | read | Show the connected Robaws user |
| `robaws_search_clients` | read | Search clients |
| `robaws_get_client` | read | Get a client |
| `robaws_create_client` | **write** | Create a client |
| `robaws_search_offers` | read | Search offers |
| `robaws_get_offer` | read | Get an offer |
| `robaws_search_work_orders` | read | Search work orders |
| `robaws_get_work_order` | read | Get a work order |
| `robaws_search_sales_invoices` | read | Search sales invoices |
| `robaws_get_sales_invoice` | read | Get a sales invoice |
| `robaws_search_projects` | read | Search projects |
| `robaws_get_project` | read | Get a project |
| `robaws_search_articles` | read | Search articles |
| `robaws_get_article` | read | Get an article |
| `robaws_search_suppliers` | read | Search suppliers |
| `robaws_usage_status` | meta | Usage status (free-tier meter) |
| `robaws_request_feature` | meta | Request a missing feature |
| `robaws_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `robaws_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/robaws/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `robaws_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `robaws_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `robaws_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
