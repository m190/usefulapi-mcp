# Absorb LMS MCP by usefulapi

Use your [Absorb LMS](https://www.absorblms.com) account from Claude, Cursor, or any MCP client. Read users, courses, enrollments, groups and certificates, and make single-record changes to users, enrollments and group members. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://absorb-lms.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://absorb-lms.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http absorb-lms https://absorb-lms.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=absorb-lms&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fabsorb-lms.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "absorb-lms": {
      "url": "https://absorb-lms.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Absorb LMS credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/absorb-lms/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Integration API key**, the **OAuth Client ID**, the **OAuth Client Secret** and your **portal region**, from Client Settings → Integration API in your Absorb portal. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `absorb_list_users` | read | List users |
| `absorb_get_user` | read | Get user |
| `absorb_list_departments` | read | List departments |
| `absorb_get_department` | read | Get department |
| `absorb_list_groups` | read | List groups |
| `absorb_get_group` | read | Get group |
| `absorb_list_courses` | read | List courses |
| `absorb_get_course` | read | Get course |
| `absorb_list_course_enrollments` | read | List course enrollments |
| `absorb_list_user_enrollments` | read | List user enrollments |
| `absorb_get_user_course_enrollment` | read | Get user course enrollment |
| `absorb_list_enrollment_credits` | read | List enrollment credits |
| `absorb_list_instructor_led_courses` | read | List instructor-led courses |
| `absorb_list_user_certificates` | read | List user certificates |
| `absorb_get_certificate` | read | Get certificate |
| `absorb_list_user_competencies` | read | List user competencies |
| `absorb_get_learning_path` | read | Get learning path |
| `absorb_list_ecommerce_transactions` | read | List e-commerce transactions |
| `absorb_get_ecommerce_transaction` | read | Get e-commerce transaction |
| `absorb_list_portal_routes` | read | List portal routes |
| `absorb_upsert_user` | **write** | Create or update user |
| `absorb_enroll_user_in_course` | **write** | Enroll user in course |
| `absorb_unenroll_enrollment` | **write** | Unenroll enrollment |
| `absorb_add_user_to_group` | **write** | Add user to group |
| `absorb_remove_user_from_group` | **write** | Remove user from group |
| `absorb_bulk_upload_users` | **write** | Bulk create or update users |
| `absorb_usage_status` | meta | Usage status (free-tier meter) |
| `absorb_request_feature` | meta | Request a missing feature |
| `absorb_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `absorb_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/absorb-lms/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `absorb_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `absorb_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `absorb_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
