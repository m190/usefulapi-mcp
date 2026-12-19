# Ruddr MCP by usefulapi

Use your [Ruddr](https://www.ruddr.io) account from Claude, Cursor, or any MCP client. It reads projects, clients, members, time entries, allocations, expenses and project roles, and it changes nothing. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://ruddr.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://ruddr.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http ruddr https://ruddr.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=ruddr&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fruddr.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "ruddr": {
      "url": "https://ruddr.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Ruddr credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/ruddr/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Ruddr API key** (create it in Ruddr under Settings → API Keys; a read-only key is enough). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `ruddr_list_projects` | read | List projects |
| `ruddr_get_project` | read | Get a project |
| `ruddr_list_clients` | read | List clients |
| `ruddr_get_client` | read | Get a client |
| `ruddr_list_members` | read | List members |
| `ruddr_get_member` | read | Get a member |
| `ruddr_list_time_entries` | read | List time entries |
| `ruddr_get_time_entry` | read | Get a time entry |
| `ruddr_list_allocations` | read | List allocations |
| `ruddr_get_allocation` | read | Get an allocation |
| `ruddr_list_expense_items` | read | List expense items |
| `ruddr_get_expense_item` | read | Get an expense item |
| `ruddr_list_expense_reports` | read | List expense reports |
| `ruddr_get_expense_report` | read | Get an expense report |
| `ruddr_list_project_roles` | read | List project roles |
| `ruddr_get_project_role` | read | Get a project role |
| `ruddr_usage_status` | meta | Usage status (free-tier meter) |
| `ruddr_request_feature` | meta | Request a missing feature |
| `ruddr_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `ruddr_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/ruddr/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `ruddr_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `ruddr_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `ruddr_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
