# Honeybadger MCP by usefulapi

Use your [Honeybadger](https://www.honeybadger.io) account from Claude, Cursor, or any MCP client. It reads faults, notices, deploys, uptime sites, check-ins and alarms, and can resolve faults or comment on them. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://honeybadger.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://honeybadger.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http honeybadger https://honeybadger.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=honeybadger&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhoneybadger.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "honeybadger": {
      "url": "https://honeybadger.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Honeybadger credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/honeybadger/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Honeybadger API token** (a personal token starts with `hbu_` and is created under User settings → API Access; an account token starts with `hba_`) and your **Honeybadger region** (US or EU). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `honeybadger_get_token` | read | Get token details |
| `honeybadger_get_account` | read | Get the account |
| `honeybadger_list_projects` | read | List projects |
| `honeybadger_get_project` | read | Get a project |
| `honeybadger_get_project_stats` | read | Get project stats |
| `honeybadger_list_project_occurrences` | read | List occurrence counts for all projects |
| `honeybadger_list_faults` | read | List faults |
| `honeybadger_get_fault` | read | Get a fault |
| `honeybadger_get_fault_summary` | read | Get fault counts |
| `honeybadger_list_fault_notices` | read | List notices of a fault |
| `honeybadger_get_notice` | read | Get a notice |
| `honeybadger_list_fault_comments` | read | List comments on a fault |
| `honeybadger_list_deploys` | read | List deploys |
| `honeybadger_list_uptime_sites` | read | List uptime sites |
| `honeybadger_list_uptime_outages` | read | List outages of an uptime site |
| `honeybadger_list_check_ins` | read | List check-ins |
| `honeybadger_list_check_in_events` | read | List check-in events |
| `honeybadger_list_environments` | read | List environments |
| `honeybadger_list_alarms` | read | List alarms |
| `honeybadger_list_alarm_history` | read | List alarm trigger history |
| `honeybadger_list_status_pages` | read | List status pages |
| `honeybadger_run_insights_query` | read | Run an Insights query |
| `honeybadger_resolve_faults` | **write** | Resolve faults |
| `honeybadger_create_fault_comment` | **write** | Comment on a fault |
| `honeybadger_usage_status` | meta | Usage status (free-tier meter) |
| `honeybadger_request_feature` | meta | Request a missing feature |
| `honeybadger_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `honeybadger_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/honeybadger/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `honeybadger_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `honeybadger_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `honeybadger_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
