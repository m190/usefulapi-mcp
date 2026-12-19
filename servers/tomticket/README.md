# TomTicket MCP by usefulapi

Use your [TomTicket](https://www.tomticket.com) account from Claude, Cursor, or any MCP client. Read tickets, customers and the knowledge base, and open, answer and close tickets. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://tomticket.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://tomticket.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http tomticket https://tomticket.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=tomticket&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftomticket.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "tomticket": {
      "url": "https://tomticket.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your TomTicket credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/tomticket/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **TomTicket API token** (TomTicket → Administração → Configurações da Conta → API → Novo Token). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `tomticket_list_tickets` | read | List tickets |
| `tomticket_get_ticket` | read | Get ticket |
| `tomticket_list_customers` | read | List customers |
| `tomticket_get_customer` | read | Get customer |
| `tomticket_list_organizations` | read | List organizations |
| `tomticket_list_departments` | read | List departments |
| `tomticket_list_department_statuses` | read | List department statuses |
| `tomticket_list_department_categories` | read | List department categories |
| `tomticket_list_department_operators` | read | List department operators |
| `tomticket_list_ticket_custom_fields` | read | List ticket custom fields |
| `tomticket_search_knowledge_base` | read | Search knowledge base |
| `tomticket_read_knowledge_base_article` | read | Read knowledge base article |
| `tomticket_create_ticket` | **write** | Create ticket |
| `tomticket_reply_to_ticket` | **write** | Reply to ticket |
| `tomticket_add_ticket_comment` | **write** | Add ticket comment |
| `tomticket_update_ticket` | **write** | Update ticket |
| `tomticket_finish_ticket` | **write** | Finish ticket |
| `tomticket_create_customer` | **write** | Create customer |
| `tomticket_update_customer` | **write** | Update customer |
| `tomticket_usage_status` | meta | Usage status (free-tier meter) |
| `tomticket_request_feature` | meta | Request a missing feature |
| `tomticket_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `tomticket_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/tomticket/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `tomticket_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `tomticket_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `tomticket_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
