# Systim MCP by usefulapi

Use your [Systim](https://systim.pl) account from Claude, Cursor, or any MCP client. Read sales invoices, customer contacts, company records, products, bookkeeping entries and accounting reports. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://systim.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://systim.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http systim https://systim.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=systim&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsystim.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "systim": {
      "url": "https://systim.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Systim credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/systim/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Systim account name**, **Systim username** and **generated API password** (the account name is the subdomain before .systim.pl; generate the password under Użytkownicy). Systim’s API bypasses user permission checks and grants full read and write access even when the app user has limited permissions; this connector exposes read-only tools. If your account has an API IP allowlist, it must permit the service’s egress IP. The server validates the credentials and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `systim_list_sales_invoices` | read | List Systim sales invoices |
| `systim_list_customers` | read | List Systim customer contacts |
| `systim_list_companies` | read | List Systim companies |
| `systim_list_products` | read | List Systim products |
| `systim_list_accounting_years` | read | List Systim accounting years |
| `systim_list_kpir` | read | List Systim KPiR entries |
| `systim_generate_balance_sheet` | read | Generate Systim balance sheet |
| `systim_generate_profit_and_loss` | read | Generate Systim profit and loss report |
| `systim_usage_status` | meta | Usage status (free-tier meter) |
| `systim_request_feature` | meta | Request a missing feature |
| `systim_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `systim_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/systim/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `systim_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `systim_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `systim_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
