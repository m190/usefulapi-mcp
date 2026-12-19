# AcademyOcean MCP by usefulapi

Use your [AcademyOcean](https://academyocean.com) account from Claude, Cursor, or any MCP client. Read learners, courses, teams, progress, quiz results and certificates. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://academyocean.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://academyocean.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http academyocean https://academyocean.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=academyocean&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Facademyocean.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "academyocean": {
      "url": "https://academyocean.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your AcademyOcean credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/academyocean/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **AcademyOcean Client ID** and **AcademyOcean Client Secret**, copied from **Settings → API** after you register a new OAuth application. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `academyocean_list_academies` | read | List academies |
| `academyocean_list_courses` | read | List courses |
| `academyocean_list_teams` | read | List teams |
| `academyocean_list_learners` | read | List learners |
| `academyocean_get_learner_progress` | read | Get a learner's course progress |
| `academyocean_learners_registered` | read | Learners registered on a date |
| `academyocean_learners_repeated_logins` | read | Learners with repeated logins |
| `academyocean_learners_completed_course` | read | Learners who completed a course |
| `academyocean_course_progress_by_learners` | read | Learners' progress in a course |
| `academyocean_learners_by_score` | read | Learners by score |
| `academyocean_passive_learners` | read | Passive learners |
| `academyocean_learners_churn_at_content` | read | Learners who stopped at a lesson |
| `academyocean_learners_by_country` | read | Learners from a country |
| `academyocean_learner_certificates` | read | Get a learner's certificates |
| `academyocean_learner_variables` | read | Get learners' custom variables |
| `academyocean_learner_quiz_statistics` | read | Get learners' quiz statistics |
| `academyocean_check_learner_invites` | read | Check learner invitations |
| `academyocean_usage_status` | meta | Usage status (free-tier meter) |
| `academyocean_request_feature` | meta | Request a missing feature |
| `academyocean_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `academyocean_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/academyocean/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `academyocean_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `academyocean_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `academyocean_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
