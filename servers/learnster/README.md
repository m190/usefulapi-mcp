# Learnster MCP by usefulapi

Use your [Learnster](https://www.learnster.com) account from Claude, Cursor, or any MCP client. Read learners, sessions, teams and tags, and change team members, learner tags and session results. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://learnster.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://learnster.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http learnster https://learnster.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=learnster&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Flearnster.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "learnster": {
      "url": "https://learnster.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Learnster credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/learnster/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **instance** (the part before .learnster.com), your **vendor id**, and the **client ID** and **client secret** of an API client, from Learnster Studio under Settings → Integrations → API (ask your Learnster contact for the instance and vendor id if you cannot find them). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `learnster_list_students` | read | List learners |
| `learnster_get_student` | read | Get learner |
| `learnster_list_student_sessions` | read | List a learner's sessions |
| `learnster_list_student_history` | read | List a learner's history |
| `learnster_list_student_teams` | read | List a learner's teams |
| `learnster_list_student_tags` | read | List a learner's tags |
| `learnster_list_sessions` | read | List sessions |
| `learnster_get_session` | read | Get session |
| `learnster_list_session_participants` | read | List session participants |
| `learnster_list_teams` | read | List teams |
| `learnster_get_team` | read | Get team |
| `learnster_list_team_members` | read | List team members |
| `learnster_list_team_managers` | read | List team managers |
| `learnster_list_tags` | read | List tags |
| `learnster_list_tag_students` | read | List learners with a tag |
| `learnster_list_custom_attributes` | read | List custom attributes |
| `learnster_list_roles` | read | List assignable roles |
| `learnster_add_team_member` | **write** | Add team member |
| `learnster_remove_team_member` | **write** | Remove team member |
| `learnster_add_student_to_tag` | **write** | Add tag to learner |
| `learnster_remove_student_from_tag` | **write** | Remove tag from learner |
| `learnster_mark_participant_passed` | **write** | Mark participant passed or failed |
| `learnster_bulk_update_tag_students` | **write** | Bulk add and remove tag |
| `learnster_bulk_mark_participants` | **write** | Bulk mark participants |
| `learnster_usage_status` | meta | Usage status (free-tier meter) |
| `learnster_request_feature` | meta | Request a missing feature |
| `learnster_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `learnster_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/learnster/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `learnster_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `learnster_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `learnster_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
