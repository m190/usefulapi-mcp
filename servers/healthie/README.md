# Healthie MCP by usefulapi

Query patients, appointments, charting forms, tasks and metrics in your Healthie practice — and create tasks and notes — from Claude, Cursor, or any MCP client. Hosted, no local install — connect with your Healthie API key.

**Live endpoint:** `https://healthie.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/healthie

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://healthie.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http healthie https://healthie.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=healthie&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhealthie.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "healthie": {
      "url": "https://healthie.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Healthie credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/healthie/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your Healthie API key. It's validated, stored per-user, and scoped to you.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `healthie_current_user` | read | Current user / account |
| `healthie_get_organization` | read | Get organization |
| `healthie_list_patients` | read | List patients / clients |
| `healthie_get_user` | read | Get a user / patient |
| `healthie_list_appointments` | read | List appointments |
| `healthie_get_appointment` | read | Get an appointment |
| `healthie_list_appointment_types` | read | List appointment types |
| `healthie_list_forms` | read | List charting / intake form templates |
| `healthie_list_form_answer_groups` | read | List completed forms / charting notes |
| `healthie_list_documents` | read | List documents |
| `healthie_list_tasks` | read | List tasks |
| `healthie_list_goals` | read | List goals |
| `healthie_list_metric_entries` | read | List metric entries |
| `healthie_list_conversations` | read | List conversations |
| `healthie_create_task` | **write** | Create a task (WRITE — creates a record) |
| `healthie_create_note` | **write** | Create a note / chat entry (WRITE — creates a record) |
| `healthie_usage_status` | meta | Usage status (free-tier meter) |
| `healthie_request_feature` | meta | Request a missing feature |
| `healthie_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `healthie_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/healthie/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `healthie_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `healthie_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `healthie_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
