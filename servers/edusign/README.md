# Edusign MCP by usefulapi

Use your [Edusign](https://edusign.com) account from Claude, Cursor, or any MCP client. Read courses, attendance, students, groups, professors and documents, and mark attendance. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://edusign.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://edusign.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http edusign https://edusign.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=edusign&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fedusign.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "edusign": {
      "url": "https://edusign.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Edusign credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/edusign/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Edusign school API key**, created under **Settings → API & MCP → Generate an API Key** in Edusign. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `edusign_get_school` | read | Get school |
| `edusign_list_courses` | read | List courses |
| `edusign_get_course` | read | Get course |
| `edusign_get_course_by_api_id` | read | Get course by external id |
| `edusign_get_group_attendance_sheet` | read | Get group attendance sheet |
| `edusign_list_students` | read | List students |
| `edusign_get_student` | read | Get student |
| `edusign_get_student_by_email` | read | Get student by email |
| `edusign_get_student_hours_of_presence` | read | Get student hours of presence |
| `edusign_list_groups` | read | List groups |
| `edusign_get_group` | read | Get group |
| `edusign_get_group_by_name` | read | Get group by name |
| `edusign_list_professors` | read | List professors |
| `edusign_get_professor` | read | Get professor |
| `edusign_list_surveys` | read | List surveys |
| `edusign_get_survey` | read | Get survey |
| `edusign_list_classrooms` | read | List classrooms |
| `edusign_list_users` | read | List users |
| `edusign_list_documents` | read | List documents |
| `edusign_get_document` | read | Get document |
| `edusign_list_document_templates` | read | List document templates |
| `edusign_mark_student_present` | **write** | Mark student present |
| `edusign_mark_student_absent` | **write** | Mark student absent |
| `edusign_set_student_attendance_comment` | **write** | Set student attendance comment |
| `edusign_usage_status` | meta | Usage status (free-tier meter) |
| `edusign_request_feature` | meta | Request a missing feature |
| `edusign_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `edusign_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/edusign/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `edusign_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `edusign_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `edusign_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
