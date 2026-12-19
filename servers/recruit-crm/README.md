# Recruit CRM MCP by usefulapi

Use your [Recruit CRM](https://recruitcrm.io) account from Claude, Cursor, or any MCP client. Search and read candidates, jobs, companies, contacts, deals, tasks and notes, and add a candidate, a note or a task. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://recruit-crm.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://recruit-crm.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http recruit-crm https://recruit-crm.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=recruit-crm&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frecruit-crm.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "recruit-crm": {
      "url": "https://recruit-crm.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Recruit CRM credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/recruit-crm/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Recruit CRM API token** (Admin Settings → API & Integrations; only the Account Owner can copy it, and the API needs the Business plan or higher). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `recruitcrm_search_candidates` | read | Search candidates |
| `recruitcrm_list_candidates` | read | List candidates |
| `recruitcrm_get_candidate` | read | Get a candidate |
| `recruitcrm_count_candidates` | read | Count candidates |
| `recruitcrm_get_candidate_work_history` | read | Get candidate work history |
| `recruitcrm_get_candidate_education_history` | read | Get candidate education history |
| `recruitcrm_get_candidate_hiring_stage` | read | Get candidate hiring stage for a job |
| `recruitcrm_list_jobs` | read | List jobs |
| `recruitcrm_search_jobs` | read | Search jobs |
| `recruitcrm_get_job` | read | Get a job |
| `recruitcrm_get_job_assigned_candidates` | read | List candidates assigned to a job |
| `recruitcrm_search_companies` | read | Search companies |
| `recruitcrm_get_company` | read | Get a company |
| `recruitcrm_search_contacts` | read | Search contacts |
| `recruitcrm_get_contact` | read | Get a contact |
| `recruitcrm_search_deals` | read | Search deals |
| `recruitcrm_get_deal` | read | Get a deal |
| `recruitcrm_search_tasks` | read | Search tasks |
| `recruitcrm_get_task` | read | Get a task |
| `recruitcrm_create_task` | **write** | Create a task |
| `recruitcrm_search_notes` | read | Search notes |
| `recruitcrm_create_note` | **write** | Create a note |
| `recruitcrm_create_candidate` | **write** | Create a candidate |
| `recruitcrm_search_meetings` | read | Search meetings |
| `recruitcrm_search_placements` | read | Search placements |
| `recruitcrm_search_invoices` | read | Search invoices |
| `recruitcrm_list_users` | read | List users |
| `recruitcrm_list_hiring_pipelines` | read | List hiring pipelines |
| `recruitcrm_get_pipeline_stages` | read | Get pipeline stages |
| `recruitcrm_list_hotlists` | read | List hotlists |
| `recruitcrm_list_custom_fields` | read | List custom fields |
| `recruitcrm_usage_status` | meta | Usage status (free-tier meter) |
| `recruitcrm_request_feature` | meta | Request a missing feature |
| `recruitcrm_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `recruitcrm_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/recruit-crm/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `recruitcrm_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `recruitcrm_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `recruitcrm_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
