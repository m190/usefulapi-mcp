# Exact Officient MCP by usefulapi

Use your [Exact Officient](https://www.officient.io/) account from Claude, Cursor, or any MCP client. Read people, teams, leave, contracts, company cars and assets, within what your Officient user may see. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://officient.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://officient.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http officient https://officient.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=officient&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fofficient.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "officient": {
      "url": "https://officient.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you enter your own Exact Officient app's client ID and secret, then sign in with your Exact Officient account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/officient/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Client ID** and **Client secret** of your own Exact Officient client app (an admin creates it under **Developers** in Officient), then you sign in to Exact Officient and approve access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `officient_get_account` | read | Get account |
| `officient_list_people` | read | List people |
| `officient_search_people` | read | Search people |
| `officient_get_person` | read | Get person |
| `officient_get_person_manager` | read | Get person's manager |
| `officient_get_weekly_schedule` | read | Get weekly schedule |
| `officient_list_teams` | read | List teams |
| `officient_get_role_history` | read | Get role history |
| `officient_get_current_wage` | read | Get current wage |
| `officient_list_functions` | read | List job functions |
| `officient_get_function` | read | Get job function |
| `officient_list_contracts` | read | List contracts |
| `officient_get_contract` | read | Get contract |
| `officient_list_leave_requests` | read | List leave requests |
| `officient_get_leave_request` | read | Get leave request |
| `officient_get_calendar` | read | Get calendar |
| `officient_list_event_types` | read | List leave and event types |
| `officient_get_leave_limits` | read | Get leave limits |
| `officient_list_custom_fields` | read | List custom fields |
| `officient_list_documents` | read | List documents |
| `officient_list_vehicles` | read | List vehicles |
| `officient_get_vehicle` | read | Get vehicle |
| `officient_list_assets` | read | List assets |
| `officient_get_asset` | read | Get asset |
| `officient_list_performance_reviews` | read | List performance reviews |
| `officient_list_budget_items` | read | List budget items |
| `officient_list_dimona_declarations` | read | List Dimona declarations |
| `officient_list_webhooks` | read | List webhooks |
| `officient_usage_status` | meta | Usage status (free-tier meter) |
| `officient_request_feature` | meta | Request a missing feature |
| `officient_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `officient_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/officient/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `officient_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `officient_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `officient_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
