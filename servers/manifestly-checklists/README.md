# Manifestly MCP by usefulapi

Use your [Manifestly](https://www.manifest.ly) account from Claude, Cursor, or any MCP client. Read workflows, runs and tasks, start runs, complete or reopen tasks, and add comments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://manifestly-checklists.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://manifestly-checklists.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http manifestly-checklists https://manifestly-checklists.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=manifestly-checklists&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmanifestly-checklists.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "manifestly-checklists": {
      "url": "https://manifestly-checklists.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Manifestly credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/manifestly-checklists/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Manifestly AI agent API key** (shown once when an admin creates the agent under Settings → Users → AI agents; the AI Agents beta must be on). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `manifestlychecklists_whoami` | read | Show the connected account |
| `manifestlychecklists_list_workflows` | read | List workflows |
| `manifestlychecklists_get_workflow` | read | Get a workflow |
| `manifestlychecklists_list_workflow_steps` | read | List workflow steps |
| `manifestlychecklists_list_runs` | read | List runs |
| `manifestlychecklists_get_run` | read | Get a run |
| `manifestlychecklists_get_run_summary` | read | Get a run summary |
| `manifestlychecklists_list_run_steps` | read | List run steps |
| `manifestlychecklists_get_run_step` | read | Get a run step |
| `manifestlychecklists_list_run_step_comments` | read | List run step comments |
| `manifestlychecklists_list_assignments` | read | List assignments |
| `manifestlychecklists_list_users` | read | List users |
| `manifestlychecklists_list_departments` | read | List departments |
| `manifestlychecklists_list_roles` | read | List roles |
| `manifestlychecklists_list_data_tables` | read | List data tables |
| `manifestlychecklists_list_data_table_rows` | read | List data table rows |
| `manifestlychecklists_create_run` | **write** | Start a new run |
| `manifestlychecklists_change_run_step_state` | **write** | Complete, reopen or start a run step |
| `manifestlychecklists_add_run_step_comment` | **write** | Add a comment to a run step |
| `manifestlychecklists_usage_status` | meta | Usage status (free-tier meter) |
| `manifestlychecklists_request_feature` | meta | Request a missing feature |
| `manifestlychecklists_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `manifestlychecklists_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/manifestly-checklists/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `manifestlychecklists_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `manifestlychecklists_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `manifestlychecklists_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
