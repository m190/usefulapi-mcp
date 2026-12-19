# Clientify MCP by usefulapi

Use your [Clientify](https://www.clientify.com) account from Claude, Cursor, or any MCP client. Read contacts, companies, deals, pipelines and tasks, and create contacts, notes, deals and tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://clientify.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://clientify.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http clientify https://clientify.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=clientify&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fclientify.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "clientify": {
      "url": "https://clientify.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Clientify credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/clientify/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Clientify API key**, found under **Settings → API** in Clientify (an admin account with the API add-on). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `clientify_list_contacts` | read | List contacts |
| `clientify_get_contact` | read | Get a contact |
| `clientify_list_contact_tags` | read | List contact tags |
| `clientify_list_companies` | read | List companies |
| `clientify_get_company` | read | Get a company |
| `clientify_list_deals` | read | List deals |
| `clientify_get_deal` | read | Get a deal |
| `clientify_list_pipelines` | read | List deal pipelines |
| `clientify_list_tasks` | read | List tasks |
| `clientify_get_task` | read | Get a task |
| `clientify_list_task_types` | read | List task types |
| `clientify_list_users` | read | List users |
| `clientify_get_current_user` | read | Get the current user |
| `clientify_list_custom_fields` | read | List custom fields |
| `clientify_create_contact` | **write** | Create a contact |
| `clientify_add_contact_note` | **write** | Add a note to a contact |
| `clientify_create_deal` | **write** | Create a deal |
| `clientify_create_task` | **write** | Create a task |
| `clientify_complete_task` | **write** | Complete a task |
| `clientify_usage_status` | meta | Usage status (free-tier meter) |
| `clientify_request_feature` | meta | Request a missing feature |
| `clientify_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `clientify_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/clientify/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `clientify_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `clientify_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `clientify_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
