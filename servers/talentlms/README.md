# TalentLMS MCP by usefulapi

Use [TalentLMS](https://www.talentlms.com) from Claude, Cursor, or any MCP client — read TalentLMS users, courses, groups, branches and progress; create learners and enroll users.
Hosted, no local install: connect with your own TalentLMS credentials.

**Live endpoint:** `https://talentlms.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/talentlms

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://talentlms.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http talentlms https://talentlms.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=talentlms&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftalentlms.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "talentlms": {
      "url": "https://talentlms.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your TalentLMS credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/talentlms/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **TalentLMS portal subdomain and API key**.
Your credentials are validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `talentlms_get_portal_statistics` | read | Get portal statistics |
| `talentlms_get_timeline` | read | Get timeline |
| `talentlms_list_users` | read | List users |
| `talentlms_get_user` | read | Get a user |
| `talentlms_list_user_courses` | read | List a user's courses |
| `talentlms_list_user_groups` | read | List a user's groups |
| `talentlms_list_user_branches` | read | List a user's branches |
| `talentlms_list_user_certificates` | read | List a user's certificates |
| `talentlms_get_course_progress` | read | Get a user's progress in a course |
| `talentlms_list_courses` | read | List courses |
| `talentlms_get_course` | read | Get a course |
| `talentlms_list_course_users` | read | List a course's users |
| `talentlms_list_categories` | read | List course categories |
| `talentlms_list_learning_paths` | read | List learning paths |
| `talentlms_list_groups` | read | List groups |
| `talentlms_get_group` | read | Get a group |
| `talentlms_list_group_users` | read | List a group's users |
| `talentlms_list_branches` | read | List branches |
| `talentlms_get_branch` | read | Get a branch |
| `talentlms_list_branch_users` | read | List a branch's users |
| `talentlms_create_user` | **write** | Create a learner |
| `talentlms_enroll_user_in_course` | **write** | Enroll a user in a course |
| `talentlms_add_user_to_group` | **write** | Add a user to a group |
| `talentlms_usage_status` | meta | Usage status (free-tier meter) |
| `talentlms_request_feature` | meta | Request a missing feature |
| `talentlms_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `talentlms_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per portal) | 10,000 tool calls / month |
| **Pro+** (per portal) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/talentlms/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `talentlms_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `talentlms_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `talentlms_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by TalentLMS.
