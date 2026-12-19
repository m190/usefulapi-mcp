# Teach 'n Go MCP by usefulapi

Use your [Teach 'n Go](https://www.teachngo.com) account from Claude, Cursor, or any MCP client. Read students, prospects, staff, classes, lessons, attendance, grades and payments, and update students, enroll them in classes or add notes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://teach-n-go.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://teach-n-go.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http teach-n-go https://teach-n-go.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=teach-n-go&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fteach-n-go.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "teach-n-go": {
      "url": "https://teach-n-go.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Teach 'n Go credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/teach-n-go/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the school's **API key** (a school administrator creates it under School settings → Edit school → Developers → Generate API key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `teachngo_list_students` | read | List students |
| `teachngo_list_prospects` | read | List prospects |
| `teachngo_list_staff` | read | List teachers and staff |
| `teachngo_list_courses` | read | List courses |
| `teachngo_list_lessons` | read | List lessons of a course |
| `teachngo_list_teacher_availability` | read | List teacher availability |
| `teachngo_list_attendance` | read | List attendance records |
| `teachngo_list_gradebook_grades` | read | List gradebook grades |
| `teachngo_list_student_behaviours` | read | List student behaviour records |
| `teachngo_list_payments` | read | List payments |
| `teachngo_list_receipts` | read | List receipts |
| `teachngo_update_student` | **write** | Update a student |
| `teachngo_enroll_student_in_class` | **write** | Enroll a student in a class |
| `teachngo_add_student_note` | **write** | Add a student note |
| `teachngo_usage_status` | meta | Usage status (free-tier meter) |
| `teachngo_request_feature` | meta | Request a missing feature |
| `teachngo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `teachngo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/teach-n-go/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `teachngo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `teachngo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `teachngo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
