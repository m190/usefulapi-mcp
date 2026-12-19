# Nectar CRM MCP by usefulapi

Use your [Nectar CRM](https://nectarcrm.com.br) account from Claude, Cursor, or any MCP client. Read contacts, opportunities, pipelines and tasks, and update or create contacts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://nectar-crm.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://nectar-crm.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http nectar-crm https://nectar-crm.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=nectar-crm&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fnectar-crm.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "nectar-crm": {
      "url": "https://nectar-crm.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Nectar CRM credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/nectar-crm/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Nectar CRM Public Token** (Nectar CRM → Configurações → Integrações). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `nectarcrm_list_contacts` | read | List contacts |
| `nectarcrm_find_contact` | read | Find a contact |
| `nectarcrm_get_contact_statistics` | read | Get contact statistics |
| `nectarcrm_list_opportunities` | read | List opportunities |
| `nectarcrm_get_opportunity_statistics` | read | Get opportunity statistics |
| `nectarcrm_get_pipeline_totals` | read | Get pipeline totals |
| `nectarcrm_list_pipelines` | read | List pipelines |
| `nectarcrm_list_qualifications` | read | List qualifications |
| `nectarcrm_list_appointments` | read | List appointments |
| `nectarcrm_list_tasks` | read | List tasks |
| `nectarcrm_list_feed_posts` | read | List feed posts |
| `nectarcrm_list_products` | read | List products |
| `nectarcrm_list_price_tables` | read | List price tables |
| `nectarcrm_list_users` | read | List users |
| `nectarcrm_list_lookups` | read | List lookup values |
| `nectarcrm_update_contact` | **write** | Update a contact |
| `nectarcrm_upsert_contact` | **write** | Create or update a contact |
| `nectarcrm_usage_status` | meta | Usage status (free-tier meter) |
| `nectarcrm_request_feature` | meta | Request a missing feature |
| `nectarcrm_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `nectarcrm_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/nectar-crm/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `nectarcrm_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `nectarcrm_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `nectarcrm_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
