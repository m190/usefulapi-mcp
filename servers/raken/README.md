# Raken MCP by usefulapi

Use your [Raken](https://rakenapp.com) account from Claude, Cursor, or any MCP client. Read projects, daily reports, work logs, time cards, observations and budgets, and create or update projects. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://raken.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://raken.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http raken https://raken.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=raken&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fraken.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "raken": {
      "url": "https://raken.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you enter your own Raken app's client ID and secret, then sign in with your Raken account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/raken/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **client ID** and **client secret** of your own Raken OAuth app, which a Raken Account Administrator creates at `app.rakenapp.com/developer/apps`. Then you sign in to Raken and approve access. The server validates the app and stores the tokens encrypted per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `raken_get_user_info` | read | Get my Raken user |
| `raken_list_projects` | read | List projects |
| `raken_get_project` | read | Get a project |
| `raken_create_project` | **write** | Create a project |
| `raken_update_project` | **write** | Update a project |
| `raken_list_child_projects` | read | List child projects |
| `raken_list_project_members` | read | List project members |
| `raken_get_production_insights` | read | Get production insights |
| `raken_list_members` | read | List members |
| `raken_get_member` | read | Get a member |
| `raken_list_member_projects` | read | List a member's projects |
| `raken_list_daily_reports` | read | List daily reports |
| `raken_list_work_logs` | read | List work logs |
| `raken_list_time_cards` | read | List time cards |
| `raken_list_shifts` | read | List shifts |
| `raken_list_equipment` | read | List equipment |
| `raken_list_equipment_logs` | read | List equipment deployments |
| `raken_list_observations` | read | List observations |
| `raken_get_observation` | read | Get an observation |
| `raken_list_toolbox_talks` | read | List toolbox talks |
| `raken_list_checklists` | read | List checklists |
| `raken_get_checklist` | read | Get a checklist |
| `raken_list_budgets` | read | List budgets |
| `raken_list_cost_codes` | read | List cost codes |
| `raken_usage_status` | meta | Usage status (free-tier meter) |
| `raken_request_feature` | meta | Request a missing feature |
| `raken_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `raken_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/raken/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `raken_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `raken_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `raken_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
