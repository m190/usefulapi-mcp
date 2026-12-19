# Process Street MCP by usefulapi

Use your [Process Street](https://www.process.st) account from Claude, Cursor, or any MCP client. It reads workflow runs, tasks, approvals and data sets, and it searches Process Street. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://process-street.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://process-street.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http process-street https://process-street.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=process-street&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fprocess-street.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "process-street": {
      "url": "https://process-street.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Process Street credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/process-street/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Process Street API key** (an organization administrator creates it in Organization settings → API Keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `processstreet_list_workflows` | read | List workflows |
| `processstreet_get_workflow` | read | Get a workflow |
| `processstreet_list_workflow_runs` | read | List workflow runs |
| `processstreet_get_workflow_run` | read | Get a workflow run |
| `processstreet_list_run_tasks` | read | List tasks in a workflow run |
| `processstreet_get_run_task` | read | Get a task in a workflow run |
| `processstreet_list_my_tasks` | read | List tasks assigned to a user |
| `processstreet_list_run_approvals` | read | List approvals in a workflow run |
| `processstreet_list_run_assignees` | read | List assignees of a workflow run |
| `processstreet_list_run_form_values` | read | List form field values in a workflow run |
| `processstreet_list_comments` | read | List comments |
| `processstreet_list_folders` | read | List folders |
| `processstreet_list_users` | read | List users |
| `processstreet_search` | read | Search Process Street |
| `processstreet_list_data_sets` | read | List data sets |
| `processstreet_list_data_set_records` | read | List data set records |
| `processstreet_usage_status` | meta | Usage status (free-tier meter) |
| `processstreet_request_feature` | meta | Request a missing feature |
| `processstreet_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `processstreet_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/process-street/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `processstreet_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `processstreet_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `processstreet_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
