# Amberflo MCP by usefulapi

Read customers, meters, usage, plans and invoices — and create customers, assign plans or ingest usage events — from Claude, Cursor, or any MCP client. Hosted, no local install — connect with your Amberflo API key.

**Live endpoint:** `https://amberflo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/amberflo

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://amberflo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http amberflo https://amberflo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=amberflo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Famberflo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "amberflo": {
      "url": "https://amberflo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Amberflo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/amberflo/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your Amberflo API key. It's validated, stored per-user, and scoped to you.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `amberflo_list_customers` | read | List customers |
| `amberflo_get_customer` | read | Get a customer |
| `amberflo_list_meters` | read | List meters |
| `amberflo_get_usage` | read | Query usage for a meter |
| `amberflo_get_all_usage` | read | Get all usage |
| `amberflo_explain_usage` | read | Explain usage |
| `amberflo_get_customer_plan` | read | Get customer plan |
| `amberflo_list_customer_plan_history` | read | List customer plan history |
| `amberflo_list_customer_invoices` | read | List customer invoices |
| `amberflo_get_customer_invoice` | read | Get customer invoice |
| `amberflo_list_prepaid_orders` | read | List prepaid orders |
| `amberflo_create_customer` | **write** | Create customer |
| `amberflo_assign_customer_plan` | **write** | Assign customer plan |
| `amberflo_ingest_usage` | **write** | Ingest usage event |
| `amberflo_usage_status` | meta | Usage status (free-tier meter) |
| `amberflo_request_feature` | meta | Request a missing feature |
| `amberflo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `amberflo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/amberflo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `amberflo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `amberflo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `amberflo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
