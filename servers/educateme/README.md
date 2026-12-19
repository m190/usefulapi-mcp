# EducateMe MCP by usefulapi

Use your [EducateMe](https://www.educate-me.co) account from Claude, Cursor, or any MCP client. Read courses, learners, assignments, scores, scheduled webinars, feedback and the activity log, and invite learners or schedule webinars. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://educateme.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://educateme.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http educateme https://educateme.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=educateme&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Feducateme.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "educateme": {
      "url": "https://educateme.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your EducateMe credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/educateme/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **EducateMe workspace API key**, found in EducateMe under General settings → API access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `educateme_list_courses` | read | List courses |
| `educateme_list_course_activities` | read | List course activities |
| `educateme_list_course_schedules` | read | List course schedules |
| `educateme_get_course_scores` | read | Get course score matrix |
| `educateme_list_course_transcripts` | read | List video transcripts |
| `educateme_list_users` | read | List users |
| `educateme_list_tags` | read | List tags |
| `educateme_list_learner_assignments` | read | List learner assignments |
| `educateme_list_learner_submissions` | read | List learner submissions |
| `educateme_export_feedback_notes` | read | Export feedback notes |
| `educateme_export_feedback_reactions` | read | Export feedback reactions |
| `educateme_get_activity_log` | read | Get workspace activity log |
| `educateme_create_tag` | **write** | Create a tag |
| `educateme_update_user` | **write** | Update a user |
| `educateme_invite_learner_to_course` | **write** | Invite a learner to a course |
| `educateme_invite_learner_to_courses` | **write** | Invite a learner to many courses |
| `educateme_set_learner_suspended` | **write** | Suspend or unsuspend a learner |
| `educateme_remove_learner_from_course` | **write** | Remove a learner from a course |
| `educateme_create_course` | **write** | Create a course |
| `educateme_create_activity` | **write** | Create an activity |
| `educateme_update_activity` | **write** | Update an activity |
| `educateme_schedule_course_events` | **write** | Schedule course events |
| `educateme_update_course_events` | **write** | Update scheduled course events |
| `educateme_submit_assignment` | **write** | Submit an assignment for a learner |
| `educateme_usage_status` | meta | Usage status (free-tier meter) |
| `educateme_request_feature` | meta | Request a missing feature |
| `educateme_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `educateme_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/educateme/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `educateme_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `educateme_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `educateme_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
