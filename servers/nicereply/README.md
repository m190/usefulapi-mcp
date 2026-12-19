# Nicereply MCP by usefulapi

Use your [Nicereply](https://www.nicereply.com) account from Claude, Cursor, or any MCP client. Read CSAT, NPS and CES responses, scores, rated agents and customers, and tag responses or resolve their issues. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://nicereply.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://nicereply.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http nicereply https://nicereply.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=nicereply&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fnicereply.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "nicereply": {
      "url": "https://nicereply.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Nicereply credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/nicereply/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Nicereply login e-mail** and an **API token** (Nicereply → your profile → API Tokens; the token is shown once). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `nicereply_list_responses` | read | List survey responses |
| `nicereply_get_response` | read | Get survey response |
| `nicereply_get_response_issue_status` | read | Get response issue status |
| `nicereply_summarize_scores` | read | Summarize CSAT / NPS / CES scores |
| `nicereply_list_surveys` | read | List surveys |
| `nicereply_get_survey` | read | Get survey |
| `nicereply_list_questions` | read | List questions |
| `nicereply_get_question` | read | Get question |
| `nicereply_get_rating_values` | read | Get rating value thresholds |
| `nicereply_list_feedback_objects` | read | List rated users (feedback objects) |
| `nicereply_get_feedback_object` | read | Get rated user (feedback object) |
| `nicereply_list_feedback_object_groups` | read | List feedback object groups |
| `nicereply_get_feedback_object_group` | read | Get feedback object group |
| `nicereply_list_customers` | read | List customers |
| `nicereply_get_customer` | read | Get customer |
| `nicereply_list_users` | read | List account users |
| `nicereply_get_user` | read | Get account user |
| `nicereply_list_tags` | read | List tags |
| `nicereply_get_tag` | read | Get tag |
| `nicereply_list_integrations` | read | List integrations |
| `nicereply_get_integration` | read | Get integration |
| `nicereply_list_unsubscribes` | read | List unsubscribes |
| `nicereply_create_tag` | **write** | Create tag |
| `nicereply_assign_tag` | **write** | Assign tag to response |
| `nicereply_unassign_tag` | **write** | Remove tag from response |
| `nicereply_set_issue_status` | **write** | Resolve or ignore a response issue |
| `nicereply_usage_status` | meta | Usage status (free-tier meter) |
| `nicereply_request_feature` | meta | Request a missing feature |
| `nicereply_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `nicereply_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/nicereply/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `nicereply_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `nicereply_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `nicereply_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
