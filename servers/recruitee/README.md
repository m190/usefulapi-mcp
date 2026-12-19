# Recruitee MCP by usefulapi

Use [Recruitee](https://recruitee.com) from Claude, Cursor, or any MCP client — search candidates, jobs, pipelines, tasks and interviews, and add candidates, notes, tags and stage moves.
Hosted, no local install: connect with your own Recruitee credentials.

**Live endpoint:** `https://recruitee.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/recruitee

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://recruitee.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http recruitee https://recruitee.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=recruitee&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frecruitee.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "recruitee": {
      "url": "https://recruitee.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Recruitee credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/recruitee/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Recruitee company ID** and **personal API token** (Settings > Apps and plugins > Personal API tokens).
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `recruitee_get_current_user` | read | Get the current user |
| `recruitee_list_team_members` | read | List team members |
| `recruitee_search_candidates` | read | Search candidates |
| `recruitee_list_candidates` | read | List candidates |
| `recruitee_get_candidate` | read | Get one candidate |
| `recruitee_list_candidate_notes` | read | List a candidate's notes |
| `recruitee_list_candidate_email_threads` | read | List candidate email threads |
| `recruitee_get_email_thread` | read | Get candidate email thread |
| `recruitee_list_offers` | read | List jobs |
| `recruitee_get_offer` | read | Get one job |
| `recruitee_get_pipeline_template` | read | Get a hiring pipeline |
| `recruitee_list_departments` | read | List departments |
| `recruitee_list_locations` | read | List locations |
| `recruitee_list_tags` | read | List candidate tags |
| `recruitee_list_disqualify_reasons` | read | List disqualify reasons |
| `recruitee_list_tasks` | read | List tasks |
| `recruitee_list_interview_events` | read | List interviews |
| `recruitee_list_evaluations` | read | List evaluations |
| `recruitee_list_sources` | read | List candidate sources |
| `recruitee_list_job_notes` | read | List a job's notes |
| `recruitee_list_job_placements` | read | List the candidates on a job |
| `recruitee_get_interview_event` | read | Get one interview |
| `recruitee_create_candidate` | **write** | Create a candidate |
| `recruitee_update_candidate` | **write** | Update a candidate |
| `recruitee_add_candidate_note` | **write** | Add a note to a candidate |
| `recruitee_add_candidate_tags` | **write** | Tag a candidate |
| `recruitee_assign_candidate_to_offer` | **write** | Add a candidate to a job |
| `recruitee_move_candidate_stage` | **write** | Move a candidate to another stage |
| `recruitee_create_task` | **write** | Create a task |
| `recruitee_create_talent_pool` | **write** | Create a talent pool |
| `recruitee_create_job` | **write** | Create a job |
| `recruitee_set_job_status` | **write** | Publish, unpublish or close a job |
| `recruitee_set_task_completed` | **write** | Complete or reopen a task |
| `recruitee_disqualify_candidate` | **write** | Disqualify a candidate from one job |
| `recruitee_requalify_candidate` | **write** | Requalify a candidate on one job |
| `recruitee_hiring_report` | read | Hiring report: candidates per job and stage |
| `recruitee_usage_status` | meta | Usage status (free-tier meter) |
| `recruitee_request_feature` | meta | Request a missing feature |
| `recruitee_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `recruitee_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/recruitee/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `recruitee_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `recruitee_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `recruitee_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Recruitee.
