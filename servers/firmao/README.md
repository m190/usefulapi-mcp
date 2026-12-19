# Firmao MCP by usefulapi

Use your [Firmao](https://www.firmao.pl) account from Claude, Cursor, or any MCP client. Read customers, contacts, projects, tasks, transactions, offers and sales notes, and create customers, projects, tasks or sales notes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://firmao.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://firmao.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http firmao https://firmao.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=firmao&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffirmao.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "firmao": {
      "url": "https://firmao.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Firmao credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/firmao/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Firmao organization id** (the word in your Firmao URL after login), and the **API user login** and **API user password** from Company → Settings → API settings. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `firmao_list_customers` | read | List customers |
| `firmao_list_contacts` | read | List contact persons |
| `firmao_list_projects` | read | List projects |
| `firmao_list_tasks` | read | List tasks |
| `firmao_list_products` | read | List products and services |
| `firmao_list_transactions` | read | List transactions |
| `firmao_list_offers` | read | List offers and orders |
| `firmao_list_sales_opportunities` | read | List sales opportunities |
| `firmao_list_sales_notes` | read | List sales notes |
| `firmao_list_time_entries` | read | List work time entries |
| `firmao_create_customer` | **write** | Create customer |
| `firmao_create_project` | **write** | Create project |
| `firmao_create_task` | **write** | Create task |
| `firmao_create_sales_note` | **write** | Create sales note |
| `firmao_usage_status` | meta | Usage status (free-tier meter) |
| `firmao_request_feature` | meta | Request a missing feature |
| `firmao_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `firmao_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/firmao/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `firmao_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `firmao_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `firmao_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
