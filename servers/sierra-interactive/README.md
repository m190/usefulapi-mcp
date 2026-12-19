# Sierra Interactive MCP by usefulapi

Use your [Sierra Interactive](https://www.sierrainteractive.com/) account from Claude, Cursor, or any MCP client. Find leads, notes, tasks and agents, create and update leads, and report lead sources. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sierra-interactive.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sierra-interactive.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sierra-interactive https://sierra-interactive.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sierra-interactive&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsierra-interactive.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sierra-interactive": {
      "url": "https://sierra-interactive.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Sierra Interactive credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sierra-interactive/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Sierra Interactive API key** (gear icon → Integrations → Sierra Interactive; admin access needed). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sierra_find_leads` | read | Find leads |
| `sierra_get_lead` | read | Get lead |
| `sierra_get_lead_intent_score` | read | Get lead intent score |
| `sierra_list_lead_notes` | read | List lead notes |
| `sierra_get_saved_listings` | read | Get saved listings |
| `sierra_find_saved_searches` | read | Find saved searches |
| `sierra_find_tasks` | read | Find tasks |
| `sierra_find_agents` | read | Find agents |
| `sierra_find_users` | read | Find users |
| `sierra_list_lead_sources` | read | List lead sources |
| `sierra_list_lead_tags` | read | List lead tags |
| `sierra_list_lead_ponds` | read | List lead ponds |
| `sierra_find_offices` | read | Find offices |
| `sierra_get_phone_call` | read | Get phone call |
| `sierra_get_action_plans` | read | Get action plans |
| `sierra_create_lead` | **write** | Create lead |
| `sierra_update_lead` | **write** | Update lead |
| `sierra_add_note` | **write** | Add note |
| `sierra_create_task` | **write** | Create task |
| `sierra_update_task` | **write** | Update task |
| `sierra_delete_task` | **write** | Delete task |
| `sierra_lead_source_report` | read | Lead source report |
| `sierra_usage_status` | meta | Usage status (free-tier meter) |
| `sierra_request_feature` | meta | Request a missing feature |
| `sierra_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sierra_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sierra-interactive/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sierra_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sierra_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sierra_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
