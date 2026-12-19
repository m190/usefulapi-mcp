# Bonsai MCP by usefulapi

Use your [Bonsai](https://hellobonsai.com) account from Claude, Cursor, or any MCP client. Read clients, projects, tasks, time entries and invoices, and create records or update tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://bonsai.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://bonsai.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http bonsai https://bonsai.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=bonsai&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbonsai.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "bonsai": {
      "url": "https://bonsai.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Bonsai credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/bonsai/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Bonsai API key** (created in your Bonsai settings). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `bonsai_list_companies` | read | List companies |
| `bonsai_get_company` | read | Get a company |
| `bonsai_list_contacts` | read | List contacts |
| `bonsai_get_contact` | read | Get a contact |
| `bonsai_list_deals` | read | List deals |
| `bonsai_list_projects` | read | List projects |
| `bonsai_list_tasks` | read | List tasks |
| `bonsai_get_task` | read | Get a task |
| `bonsai_list_task_comments` | read | List task comments |
| `bonsai_list_time_entries` | read | List time entries |
| `bonsai_list_invoices` | read | List invoices |
| `bonsai_list_notes` | read | List notes |
| `bonsai_list_docs` | read | List documents |
| `bonsai_get_doc` | read | Get a document |
| `bonsai_list_team_members` | read | List team members |
| `bonsai_list_task_statuses` | read | List task statuses |
| `bonsai_list_time_off` | read | List time off |
| `bonsai_list_tax_rates` | read | List tax rates |
| `bonsai_create_company` | **write** | Create a company |
| `bonsai_create_contact` | **write** | Create a contact |
| `bonsai_create_task` | **write** | Create a task |
| `bonsai_update_task` | **write** | Update a task |
| `bonsai_create_task_comment` | **write** | Comment on a task |
| `bonsai_log_time` | **write** | Log time |
| `bonsai_create_note` | **write** | Create a note |
| `bonsai_usage_status` | meta | Usage status (free-tier meter) |
| `bonsai_request_feature` | meta | Request a missing feature |
| `bonsai_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `bonsai_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/bonsai/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `bonsai_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `bonsai_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `bonsai_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
