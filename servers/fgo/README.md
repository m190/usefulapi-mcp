# FGO MCP by usefulapi

Use your [FGO](https://www.fgo.ro) account from Claude, Cursor, or any MCP client. Read invoice status, articles and warehouses, issue invoices, and add courier tracking numbers to them. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://fgo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://fgo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http fgo https://fgo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=fgo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffgo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "fgo": {
      "url": "https://fgo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your FGO credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/fgo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **company fiscal code (CUI)** and the **Private Key** of an API user (FGO → Settings → Users → generate an API user). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `fgo_list_nomenclature` | read | List FGO reference values |
| `fgo_get_article` | read | Get an article |
| `fgo_list_warehouses` | read | List warehouses |
| `fgo_get_invoice_status` | read | Get invoice status |
| `fgo_print_invoice` | read | Get invoice PDF link |
| `fgo_create_invoice` | **write** | Create and issue an invoice |
| `fgo_add_awb` | **write** | Add courier tracking number |
| `fgo_usage_status` | meta | Usage status (free-tier meter) |
| `fgo_request_feature` | meta | Request a missing feature |
| `fgo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `fgo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/fgo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `fgo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `fgo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `fgo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
