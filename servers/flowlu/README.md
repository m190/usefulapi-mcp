# Flowlu MCP by usefulapi

Use your [Flowlu](https://flowlu.com) account from Claude, Cursor, or any MCP client. It reads CRM, task, time and invoice data, creates and updates opportunities, accounts and tasks, and logs time. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://flowlu.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://flowlu.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http flowlu https://flowlu.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=flowlu&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fflowlu.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "flowlu": {
      "url": "https://flowlu.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Flowlu credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/flowlu/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Flowlu account code** (the part before `.flowlu.com` in your address bar) and your **Flowlu API key** (created under System Settings → API Settings). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `flowlu_get_current_user` | read | Get current user |
| `flowlu_list_opportunities` | read | List opportunities |
| `flowlu_get_opportunity` | read | Get an opportunity |
| `flowlu_create_opportunity` | **write** | Create an opportunity |
| `flowlu_update_opportunity` | **write** | Update an opportunity |
| `flowlu_list_pipelines` | read | List pipelines |
| `flowlu_list_pipeline_stages` | read | List pipeline stages |
| `flowlu_list_accounts` | read | List accounts |
| `flowlu_get_account` | read | Get an account |
| `flowlu_create_account` | **write** | Create an account |
| `flowlu_update_account` | **write** | Update an account |
| `flowlu_list_tasks` | read | List tasks |
| `flowlu_get_task` | read | Get a task |
| `flowlu_list_task_stages` | read | List task stages |
| `flowlu_create_task` | **write** | Create a task |
| `flowlu_update_task` | **write** | Update a task |
| `flowlu_list_projects` | read | List projects |
| `flowlu_get_project` | read | Get a project |
| `flowlu_list_invoices` | read | List invoices |
| `flowlu_get_invoice` | read | Get an invoice |
| `flowlu_list_time_logs` | read | List time logs |
| `flowlu_create_time_log` | **write** | Create a time log |
| `flowlu_list_products` | read | List products |
| `flowlu_list_events` | read | List calendar events |
| `flowlu_list_custom_fields` | read | List custom fields |
| `flowlu_usage_status` | meta | Usage status (free-tier meter) |
| `flowlu_request_feature` | meta | Request a missing feature |
| `flowlu_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `flowlu_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/flowlu/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `flowlu_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `flowlu_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `flowlu_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
