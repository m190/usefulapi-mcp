# PlanRadar MCP by usefulapi

Use your [PlanRadar](https://www.planradar.com) account from Claude, Cursor, or any MCP client. Read projects, tickets, ticket types, documents and approval requests. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://planradar.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://planradar.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http planradar https://planradar.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=planradar&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fplanradar.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "planradar": {
      "url": "https://planradar.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your PlanRadar credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/planradar/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **PlanRadar API key** (Settings → Profile → Personal access tokens; the token needs the API Access permission) and your **account id** (the `customer_id` in your PlanRadar API URLs). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `planradar_list_projects` | read | List projects |
| `planradar_list_lists` | read | List lists |
| `planradar_list_tickets` | read | List tickets |
| `planradar_get_ticket` | read | Get ticket |
| `planradar_list_ticket_types` | read | List ticket types |
| `planradar_get_ticket_type` | read | Get ticket type |
| `planradar_list_filters` | read | List filters |
| `planradar_list_documents` | read | List documents |
| `planradar_list_approval_requests` | read | List approval requests |
| `planradar_usage_status` | meta | Usage status (free-tier meter) |
| `planradar_request_feature` | meta | Request a missing feature |
| `planradar_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `planradar_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/planradar/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `planradar_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `planradar_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `planradar_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
