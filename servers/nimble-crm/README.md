# Nimble MCP by usefulapi

Use your [Nimble](https://www.nimble.com) account from Claude, Cursor, or any MCP client. Search contacts and companies, read notes, pipelines and activities, and add contacts, notes and tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://nimble-crm.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://nimble-crm.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http nimble-crm https://nimble-crm.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=nimble-crm&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fnimble-crm.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "nimble-crm": {
      "url": "https://nimble-crm.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Nimble credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/nimble-crm/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Nimble API key** (an account admin creates it under Settings → API Token, and grants your user API access under Settings → Users). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `nimble_get_current_user` | read | Get current user |
| `nimble_search_contacts` | read | Search contacts |
| `nimble_get_contact` | read | Get contact |
| `nimble_get_contacts_by_ids` | read | Get contacts by ids |
| `nimble_list_contact_fields` | read | List contact fields |
| `nimble_list_contact_pipelines` | read | List contact pipelines |
| `nimble_list_contact_notes` | read | List contact notes |
| `nimble_get_note` | read | Get note |
| `nimble_list_activities` | read | List activities |
| `nimble_create_contact` | **write** | Create contact |
| `nimble_add_contact_note` | **write** | Add contact note |
| `nimble_create_task` | **write** | Create task |
| `nimble_usage_status` | meta | Usage status (free-tier meter) |
| `nimble_request_feature` | meta | Request a missing feature |
| `nimble_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `nimble_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/nimble-crm/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `nimble_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `nimble_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `nimble_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
