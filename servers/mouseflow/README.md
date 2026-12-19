# Mouseflow MCP by usefulapi

Use your [Mouseflow](https://www.mouseflow.com) account from Claude, Cursor, or any MCP client. Read websites, session recordings, live sessions, heatmap pages, funnels, forms, feedback surveys and journeys, read-only. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mouseflow.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mouseflow.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mouseflow https://mouseflow.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mouseflow&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmouseflow.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mouseflow": {
      "url": "https://mouseflow.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mouseflow credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mouseflow/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Mouseflow account email**, a **Mouseflow API key** (Mouseflow → API Keys) and your **data center** (US or EU, shown with your endpoint under API Keys). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mouseflow_list_websites` | read | List websites |
| `mouseflow_get_website` | read | Get a website |
| `mouseflow_list_account_users` | read | List account users |
| `mouseflow_list_recordings` | read | List session recordings |
| `mouseflow_get_recording` | read | Get a session recording |
| `mouseflow_list_live_sessions` | read | List live sessions |
| `mouseflow_list_recording_tags` | read | List recording tags |
| `mouseflow_list_recording_variables` | read | List recording variables |
| `mouseflow_list_heatmap_pages` | read | List heatmap pages |
| `mouseflow_list_heatmap_page_urls` | read | List heatmap page URLs |
| `mouseflow_list_funnels` | read | List funnels |
| `mouseflow_get_funnel_report` | read | Get a funnel report |
| `mouseflow_list_forms` | read | List forms |
| `mouseflow_get_form_report` | read | Get a form report |
| `mouseflow_list_feedback_surveys` | read | List feedback surveys |
| `mouseflow_get_feedback_survey` | read | Get a feedback survey |
| `mouseflow_list_feedback_responses` | read | List feedback responses |
| `mouseflow_list_journeys` | read | List journeys |
| `mouseflow_get_journey` | read | Get a journey |
| `mouseflow_usage_status` | meta | Usage status (free-tier meter) |
| `mouseflow_request_feature` | meta | Request a missing feature |
| `mouseflow_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mouseflow_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mouseflow/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mouseflow_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mouseflow_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mouseflow_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
