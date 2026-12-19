# Teachworks MCP by usefulapi

Use [Teachworks](https://teachworks.com) from Claude, Cursor, or any MCP client — read Teachworks students, families, tutors, lessons, invoices and payments; book lessons.
Hosted, no local install: connect with your own Teachworks credentials.

**Live endpoint:** `https://teachworks.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/teachworks

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://teachworks.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http teachworks https://teachworks.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=teachworks&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fteachworks.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "teachworks": {
      "url": "https://teachworks.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Teachworks credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/teachworks/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Teachworks API token**.
Your credentials are validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `teachworks_list_students` | read | List students |
| `teachworks_get_student` | read | Get student |
| `teachworks_list_customers` | read | List customers |
| `teachworks_get_customer` | read | Get customer |
| `teachworks_list_employees` | read | List employees |
| `teachworks_get_employee` | read | Get employee |
| `teachworks_get_employee_earnings` | read | Get employee earnings |
| `teachworks_get_lesson_totals` | read | Get lesson totals |
| `teachworks_list_lessons` | read | List lessons |
| `teachworks_get_lesson` | read | Get lesson |
| `teachworks_list_other_events` | read | List other events |
| `teachworks_list_availabilities` | read | List teacher availability |
| `teachworks_list_invoices` | read | List invoices |
| `teachworks_get_invoice` | read | Get invoice |
| `teachworks_list_payments` | read | List payments |
| `teachworks_get_payment` | read | Get payment |
| `teachworks_list_locations` | read | List locations |
| `teachworks_list_services` | read | List services |
| `teachworks_list_subjects` | read | List subjects |
| `teachworks_create_family` | **write** | Create family |
| `teachworks_create_child_student` | **write** | Create child student |
| `teachworks_create_lesson` | **write** | Create lesson |
| `teachworks_add_student_to_lesson` | **write** | Add student to lesson |
| `teachworks_create_payment` | **write** | Record payment |
| `teachworks_usage_status` | meta | Usage status (free-tier meter) |
| `teachworks_request_feature` | meta | Request a missing feature |
| `teachworks_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `teachworks_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/teachworks/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `teachworks_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `teachworks_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `teachworks_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Teachworks.
