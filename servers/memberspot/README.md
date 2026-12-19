# Memberspot MCP by usefulapi

Use your [Memberspot](https://www.memberspot.de) account from Claude, Cursor, or any MCP client. Read members, offers, courses, exams and course progress, and grant offers, turn them on or off, and set member properties. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://memberspot.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://memberspot.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http memberspot https://memberspot.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=memberspot&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmemberspot.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "memberspot": {
      "url": "https://memberspot.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Memberspot credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/memberspot/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Memberspot API key**, found or created under **Settings → Integrations → API Keys** in Memberspot. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `memberspot_get_school` | read | Get school for API key |
| `memberspot_list_offers` | read | List offers |
| `memberspot_list_courses` | read | List courses |
| `memberspot_list_exams` | read | List exams |
| `memberspot_list_exam_results` | read | List exam results |
| `memberspot_list_custom_user_properties` | read | List custom user properties |
| `memberspot_list_users` | read | List members |
| `memberspot_find_member_by_email` | read | Find member by email |
| `memberspot_find_member_by_uid` | read | Find member by uid |
| `memberspot_list_member_offers` | read | List a member's offers |
| `memberspot_list_course_progress_by_email` | read | List course progress by email |
| `memberspot_list_course_progress_by_uid` | read | List course progress by uid |
| `memberspot_get_course_progress_by_email` | read | Get course progress by email |
| `memberspot_get_course_progress_by_uid` | read | Get course progress by uid |
| `memberspot_grant_offer_by_email` | **write** | Grant an offer to a member by email |
| `memberspot_set_offer_state` | **write** | Set an offer's state for a member |
| `memberspot_set_custom_property` | **write** | Set a custom property for a member |
| `memberspot_usage_status` | meta | Usage status (free-tier meter) |
| `memberspot_request_feature` | meta | Request a missing feature |
| `memberspot_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `memberspot_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/memberspot/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `memberspot_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `memberspot_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `memberspot_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
