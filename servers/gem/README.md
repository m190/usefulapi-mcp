# Gem MCP by usefulapi

Use your [Gem](https://www.gem.com) account from Claude, Cursor, or any MCP client. Read CRM data and, where Gem ATS is enabled, ATS data (candidates, jobs, applications, interviews, offers); add notes to CRM candidates. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://gem.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://gem.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http gem https://gem.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=gem&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fgem.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "gem": {
      "url": "https://gem.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Gem credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/gem/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Gem team API key** (a team admin creates it in Gem → Team Settings). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `gem_list_users` | read | List team users |
| `gem_list_candidates` | read | List CRM candidates |
| `gem_get_candidate` | read | Get a CRM candidate |
| `gem_list_candidate_notes` | read | List notes on a CRM candidate |
| `gem_list_projects` | read | List CRM projects |
| `gem_get_project` | read | Get a CRM project |
| `gem_list_project_candidates` | read | List candidates in a CRM project |
| `gem_list_sequences` | read | List CRM sequences |
| `gem_create_candidate_note` | **write** | Add a note to a CRM candidate |
| `gem_list_jobs` | read | List ATS jobs |
| `gem_get_job` | read | Get an ATS job |
| `gem_list_applications` | read | List ATS applications |
| `gem_get_application` | read | Get an ATS application |
| `gem_list_ats_candidates` | read | List ATS candidates |
| `gem_get_ats_candidate` | read | Get an ATS candidate |
| `gem_list_offers` | read | List ATS offers |
| `gem_list_scheduled_interviews` | read | List scheduled interviews |
| `gem_list_openings` | read | List ATS openings |
| `gem_list_ats_users` | read | List ATS users |
| `gem_usage_status` | meta | Usage status (free-tier meter) |
| `gem_request_feature` | meta | Request a missing feature |
| `gem_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `gem_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/gem/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `gem_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `gem_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `gem_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
