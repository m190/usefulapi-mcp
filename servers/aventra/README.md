# Aventra MCP by usefulapi

Use your Aventra account from Claude, Cursor, or any MCP client. Read companies, contacts, tasks and offers, and create or update them. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://aventra.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://aventra.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http aventra https://aventra.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=aventra&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Faventra.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "aventra": {
      "url": "https://aventra.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Aventra credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/aventra/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Aventra API key**, which a workspace administrator creates in Aventra → Innstillinger → API-nøkler. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `aventra_get_account` | read | Check connection |
| `aventra_list_users` | read | List workspace users |
| `aventra_list_companies` | read | List companies |
| `aventra_get_company` | read | Get company |
| `aventra_create_company` | **write** | Create company |
| `aventra_update_company` | **write** | Update company |
| `aventra_add_company_note` | **write** | Add company note |
| `aventra_get_contact` | read | Get contact |
| `aventra_create_contact` | **write** | Create contact |
| `aventra_update_contact` | **write** | Update contact |
| `aventra_list_contact_points` | read | List contact details |
| `aventra_add_contact_detail` | **write** | Add contact detail |
| `aventra_list_contact_companies` | read | List contact's companies |
| `aventra_link_contact_company` | **write** | Link contact to company |
| `aventra_get_task` | read | Get task |
| `aventra_create_task` | **write** | Create task |
| `aventra_update_task` | **write** | Update or complete task |
| `aventra_get_offer` | read | Get offer |
| `aventra_create_offer` | **write** | Create offer |
| `aventra_update_offer` | **write** | Update offer |
| `aventra_usage_status` | meta | Usage status (free-tier meter) |
| `aventra_request_feature` | meta | Request a missing feature |
| `aventra_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `aventra_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/aventra/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `aventra_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `aventra_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `aventra_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
