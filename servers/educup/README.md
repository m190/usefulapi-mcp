# EducUp MCP by usefulapi

Use your [EducUp](https://educup.io) account from Claude, Cursor, or any MCP client. Browse the course catalog, manage students, enrollments and groups, and read completion, certificate and audience data. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://educup.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://educup.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http educup https://educup.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=educup&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Feducup.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "educup": {
      "url": "https://educup.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your EducUp credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/educup/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **EducUp Partner API credential** (EducUp issues it for an enabled partner account). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `educup_list_catalog_states` | read | List catalog states |
| `educup_list_catalog_departments` | read | List catalog departments |
| `educup_list_catalog_boards` | read | List catalog boards |
| `educup_list_catalog_specialties` | read | List catalog specialties |
| `educup_list_catalog_industries` | read | List catalog industries |
| `educup_list_courses` | read | List courses |
| `educup_get_course` | read | Get a course |
| `educup_list_course_content_links` | read | List course content links |
| `educup_list_products` | read | List products |
| `educup_get_product` | read | Get a product |
| `educup_list_students` | read | List students |
| `educup_get_student` | read | Get a student |
| `educup_list_student_courses` | read | List a student's courses |
| `educup_list_student_certificates` | read | List a student's certificates |
| `educup_upsert_student` | **write** | Create or update a student |
| `educup_list_enrollments` | read | List enrollments |
| `educup_get_enrollment` | read | Get an enrollment |
| `educup_create_enrollment` | **write** | Enroll a student |
| `educup_list_groups` | read | List groups |
| `educup_create_group` | **write** | Create a group |
| `educup_add_student_to_group` | **write** | Add a student to a group |
| `educup_get_audience_report` | read | Get the audience report |
| `educup_usage_status` | meta | Usage status (free-tier meter) |
| `educup_request_feature` | meta | Request a missing feature |
| `educup_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `educup_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/educup/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `educup_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `educup_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `educup_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
