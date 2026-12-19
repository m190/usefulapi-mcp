# Cflow MCP by usefulapi

Use your [Cflow](https://www.cflowapps.com) account from Claude, Cursor, or any MCP client. It reads workflows, records, approvals and comments, and it can submit records, approve or reject them, and add comments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://cflow.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://cflow.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http cflow https://cflow.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=cflow&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcflow.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "cflow": {
      "url": "https://cflow.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Cflow credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/cflow/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Cflow API key** (a Cflow admin creates it in Dashboard → Admin → API Settings), your **user key** (Profile → API Key → UserKey) and your **region** (us, ap, eu or me). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `cflow_list_workflows` | read | List workflows |
| `cflow_list_stages` | read | List workflow stages |
| `cflow_get_fields` | read | Get workflow fields |
| `cflow_list_pending_items` | read | List pending items for a user |
| `cflow_get_record` | read | Get record details |
| `cflow_get_current_stage` | read | Get current stage of a record |
| `cflow_list_triggered_workflows` | read | List workflows triggered by a record |
| `cflow_search_records` | read | Search records |
| `cflow_list_records_initiated` | read | List records initiated in a period |
| `cflow_list_records_reviewed` | read | List records reviewed in a period |
| `cflow_list_comments` | read | List comments on a record |
| `cflow_list_clarifications` | read | List pending clarification questions |
| `cflow_submit_record` | **write** | Submit a new record |
| `cflow_update_record_status` | **write** | Approve or reject a record |
| `cflow_add_comment` | **write** | Add a comment to a record |
| `cflow_usage_status` | meta | Usage status (free-tier meter) |
| `cflow_request_feature` | meta | Request a missing feature |
| `cflow_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `cflow_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/cflow/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `cflow_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `cflow_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `cflow_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
