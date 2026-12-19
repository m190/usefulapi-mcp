# Loxo MCP by usefulapi

Use your [Loxo](https://www.loxo.co) account from Claude, Cursor, or any MCP client. Search and read candidates, people, jobs, placements, deals, scorecards and the activity log, in read-only mode. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://loxo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://loxo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http loxo https://loxo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=loxo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Floxo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "loxo": {
      "url": "https://loxo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Loxo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/loxo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Loxo agency slug** (the agency part of your Loxo URL), an **API key** (Settings → API Keys; an account admin creates the key) and, optionally, a **Loxo domain**. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `loxo_get_current_user` | read | Get current user |
| `loxo_search_people` | read | Search people |
| `loxo_get_person` | read | Get a person |
| `loxo_search_companies` | read | Search companies |
| `loxo_get_company` | read | Get a company |
| `loxo_search_jobs` | read | Search jobs |
| `loxo_get_job` | read | Get a job |
| `loxo_search_candidates` | read | Search candidates |
| `loxo_list_job_candidates` | read | List candidates for a job |
| `loxo_get_job_candidate` | read | Get a job candidate |
| `loxo_search_placements` | read | Search placements |
| `loxo_get_placement` | read | Get a placement |
| `loxo_search_deals` | read | Search deals |
| `loxo_get_deal` | read | Get a deal |
| `loxo_search_person_events` | read | Search activity log |
| `loxo_list_scorecards` | read | List scorecards |
| `loxo_get_scorecard` | read | Get a scorecard |
| `loxo_list_workflow_stages` | read | List workflow stages |
| `loxo_list_job_statuses` | read | List job statuses |
| `loxo_usage_status` | meta | Usage status (free-tier meter) |
| `loxo_request_feature` | meta | Request a missing feature |
| `loxo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `loxo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/loxo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `loxo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `loxo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `loxo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
