# helloCash MCP by usefulapi

Use your [helloCash](https://hellocash.com) account from Claude, Cursor, or any MCP client. Read invoices, article and service catalogs, customer records, cashbook entries and revenue reports. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://hellocash.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hellocash.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hellocash https://hellocash.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hellocash&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhellocash.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hellocash": {
      "url": "https://hellocash.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your helloCash credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hellocash/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **helloCash API JWT** (create it in Cash Register → Settings → General → helloCash API, with company:read and the read scopes for the tools you use). The API requires a register in DEMO, PREMIUM or GASTRO mode. The server validates the token and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hellocash_get_company` | read | Get company details |
| `hellocash_list_invoices` | read | List invoices |
| `hellocash_get_invoice` | read | Get an invoice |
| `hellocash_list_articles` | read | List articles |
| `hellocash_get_article` | read | Get an article |
| `hellocash_list_customers` | read | List customers |
| `hellocash_get_customer` | read | Get a customer |
| `hellocash_list_services` | read | List services |
| `hellocash_list_employees` | read | List employees |
| `hellocash_list_cashbook_entries` | read | List cashbook entries |
| `hellocash_get_cashbook_balance` | read | Get cashbook balance |
| `hellocash_list_daily_reports` | read | List daily closing reports |
| `hellocash_list_monthly_reports` | read | List monthly reports |
| `hellocash_get_revenue_report` | read | Get revenue statistics |
| `hellocash_usage_status` | meta | Usage status (free-tier meter) |
| `hellocash_request_feature` | meta | Request a missing feature |
| `hellocash_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hellocash_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hellocash/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hellocash_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hellocash_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hellocash_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
