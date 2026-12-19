# TenantCloud MCP by usefulapi

Use your [TenantCloud](https://www.tenantcloud.com) account from Claude, Cursor, or any MCP client. Read properties, payments, balances, tasks and maintenance requests, and create or update tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://tenantcloud.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://tenantcloud.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http tenantcloud https://tenantcloud.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=tenantcloud&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftenantcloud.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "tenantcloud": {
      "url": "https://tenantcloud.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your TenantCloud credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/tenantcloud/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **TenantCloud Personal access token** (Settings → API → Personal access tokens, full-access scope). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `tenantcloud_list_properties` | read | List properties |
| `tenantcloud_get_property` | read | Get a property |
| `tenantcloud_list_transactions` | read | List transactions |
| `tenantcloud_get_transaction` | read | Get a transaction |
| `tenantcloud_list_payments` | read | List payments |
| `tenantcloud_get_payment` | read | Get a payment |
| `tenantcloud_list_balances` | read | List outstanding balances |
| `tenantcloud_list_transaction_accounts` | read | List transaction accounts |
| `tenantcloud_list_tasks` | read | List tasks |
| `tenantcloud_get_task` | read | Get a task |
| `tenantcloud_create_task` | **write** | Create a task |
| `tenantcloud_update_task` | **write** | Update a task |
| `tenantcloud_list_maintenance_requests` | read | List maintenance requests |
| `tenantcloud_get_maintenance_request` | read | Get a maintenance request |
| `tenantcloud_list_messages` | read | List messages |
| `tenantcloud_get_message` | read | Get a message |
| `tenantcloud_list_inspection_items` | read | List inspection items |
| `tenantcloud_get_inspection_item` | read | Get an inspection item |
| `tenantcloud_usage_status` | meta | Usage status (free-tier meter) |
| `tenantcloud_request_feature` | meta | Request a missing feature |
| `tenantcloud_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `tenantcloud_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/tenantcloud/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `tenantcloud_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `tenantcloud_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `tenantcloud_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
