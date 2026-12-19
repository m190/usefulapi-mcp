# Kylas MCP by usefulapi

Use your [Kylas](https://www.kylas.io) account from Claude, Cursor, or any MCP client. Read users, pipelines and leads, and create or update leads. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://kylas.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://kylas.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http kylas https://kylas.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=kylas&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fkylas.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "kylas": {
      "url": "https://kylas.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Kylas credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/kylas/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Kylas API key** (Kylas → Settings → Integrations → API KEY; only tenant users can see it). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `kylas_get_current_user` | read | Get current user |
| `kylas_lookup_users` | read | Look up users |
| `kylas_lookup_products` | read | Look up products |
| `kylas_lookup_pipelines` | read | Look up pipelines |
| `kylas_get_pipeline` | read | Get pipeline |
| `kylas_get_lead_fields` | read | Get lead fields |
| `kylas_get_lead` | read | Get lead |
| `kylas_search_leads_by_term` | read | Search leads by term |
| `kylas_create_lead` | **write** | Create lead |
| `kylas_update_lead` | **write** | Update lead |
| `kylas_usage_status` | meta | Usage status (free-tier meter) |
| `kylas_request_feature` | meta | Request a missing feature |
| `kylas_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `kylas_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/kylas/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `kylas_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `kylas_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `kylas_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
