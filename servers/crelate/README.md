# Crelate MCP by usefulapi

Use your [Crelate](https://crelate.com) account from Claude, Cursor, or any MCP client. Search candidates, contacts, jobs and companies, read notes, tasks and pipeline stages, and add notes and tasks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://crelate.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://crelate.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http crelate https://crelate.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=crelate&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcrelate.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "crelate": {
      "url": "https://crelate.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Crelate credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/crelate/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **Crelate API key** (Crelate → Settings → My Settings & Preferences; your admin must turn on API access for you). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `crelate_get_current_user` | read | Get current user |
| `crelate_get_organization` | read | Get organization |
| `crelate_list_users` | read | List users |
| `crelate_search_contacts` | read | Search contacts |
| `crelate_list_contacts` | read | List contacts |
| `crelate_get_contact` | read | Get a contact |
| `crelate_search_jobs` | read | Search jobs |
| `crelate_list_jobs` | read | List jobs |
| `crelate_get_job` | read | Get a job |
| `crelate_get_job_stage_history` | read | Get job stage history |
| `crelate_list_workflow_statuses` | read | List pipeline stages |
| `crelate_search_companies` | read | Search companies |
| `crelate_list_companies` | read | List companies |
| `crelate_get_company` | read | Get a company |
| `crelate_list_notes` | read | List notes |
| `crelate_list_tasks` | read | List tasks |
| `crelate_create_note` | **write** | Add a note |
| `crelate_create_task` | **write** | Create a task |
| `crelate_usage_status` | meta | Usage status (free-tier meter) |
| `crelate_request_feature` | meta | Request a missing feature |
| `crelate_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `crelate_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/crelate/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `crelate_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `crelate_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `crelate_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
