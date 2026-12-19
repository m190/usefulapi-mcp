# Caflou MCP by usefulapi

Use your [Caflou](https://www.caflou.com) account from Claude, Cursor, or any MCP client. It reads projects, tasks, time entries, invoices and payments, and it creates companies and tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://caflou.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://caflou.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http caflou https://caflou.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=caflou&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcaflou.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "caflou": {
      "url": "https://caflou.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Caflou credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/caflou/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Caflou API token**, created under Settings → Account settings → API, and the **account ID** if the token sees several accounts. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `caflou_list_accounts` | read | List accounts |
| `caflou_list_users` | read | List users |
| `caflou_list_companies` | read | List companies |
| `caflou_get_company` | read | Get company |
| `caflou_list_contacts` | read | List contacts |
| `caflou_get_contact` | read | Get contact |
| `caflou_list_projects` | read | List projects |
| `caflou_get_project` | read | Get project |
| `caflou_list_tasks` | read | List tasks |
| `caflou_get_task` | read | Get task |
| `caflou_list_time_entries` | read | List time entries |
| `caflou_list_invoices` | read | List invoices |
| `caflou_get_invoice` | read | Get invoice |
| `caflou_list_transfers` | read | List income and expenses |
| `caflou_list_payments` | read | List payments |
| `caflou_list_products` | read | List products |
| `caflou_list_events` | read | List events |
| `caflou_create_company` | **write** | Create company |
| `caflou_create_task` | **write** | Create task |
| `caflou_usage_status` | meta | Usage status (free-tier meter) |
| `caflou_request_feature` | meta | Request a missing feature |
| `caflou_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `caflou_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/caflou/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `caflou_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `caflou_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `caflou_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
