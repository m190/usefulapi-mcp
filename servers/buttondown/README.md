# Buttondown MCP by usefulapi

Use [Buttondown](https://buttondown.com) from Claude, Cursor, or any MCP client — subscribers, emails, analytics, tags, automations, surveys and events, plus subscribers and email drafts.
Hosted, no local install: connect with your own Buttondown credentials.

**Live endpoint:** `https://buttondown.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/buttondown

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://buttondown.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http buttondown https://buttondown.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=buttondown&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbuttondown.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "buttondown": {
      "url": "https://buttondown.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Buttondown credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/buttondown/

<!-- connect:end (generated above, edit below) -->

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `buttondown_get_account` | read | Get account |
| `buttondown_list_newsletters` | read | List newsletters |
| `buttondown_get_newsletter` | read | Get newsletter |
| `buttondown_list_subscribers` | read | List subscribers |
| `buttondown_get_subscriber` | read | Get subscriber |
| `buttondown_add_subscriber` | **write** | Add a subscriber |
| `buttondown_update_subscriber` | **write** | Update a subscriber's tags, notes or metadata |
| `buttondown_list_emails` | read | List emails |
| `buttondown_get_email` | read | Get email |
| `buttondown_get_email_analytics` | read | Get email analytics |
| `buttondown_create_email_draft` | **write** | Create an email draft |
| `buttondown_update_email_draft` | **write** | Edit an email draft |
| `buttondown_list_tags` | read | List tags |
| `buttondown_get_tag_analytics` | read | Get tag analytics |
| `buttondown_create_tag` | **write** | Create a tag |
| `buttondown_list_automations` | read | List automations |
| `buttondown_get_automation` | read | Get automation |
| `buttondown_get_automation_analytics` | read | Get automation analytics |
| `buttondown_list_surveys` | read | List surveys |
| `buttondown_list_survey_responses` | read | List survey responses |
| `buttondown_create_survey` | **write** | Create a survey |
| `buttondown_update_survey` | **write** | Edit a survey |
| `buttondown_list_segments` | read | List segments |
| `buttondown_create_segment` | **write** | Create a segment |
| `buttondown_update_segment` | **write** | Edit a segment |
| `buttondown_list_forms` | read | List forms |
| `buttondown_list_snippets` | read | List snippets |
| `buttondown_list_webhooks` | read | List webhooks |
| `buttondown_list_events` | read | List email events |
| `buttondown_usage_status` | meta | Usage status (free-tier meter) |
| `buttondown_request_feature` | meta | Request a missing feature |
| `buttondown_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `buttondown_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/buttondown/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `buttondown_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `buttondown_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `buttondown_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Buttondown.
