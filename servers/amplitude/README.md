# Amplitude MCP by usefulapi

Use your [Amplitude](https://amplitude.com) account from Claude, Cursor, or any MCP client. Read events, segmentation, funnels, retention, active users, revenue and user activity for one project. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://amplitude.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://amplitude.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http amplitude https://amplitude.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=amplitude&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Famplitude.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "amplitude": {
      "url": "https://amplitude.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Amplitude credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/amplitude/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **API key** and **secret key** of one Amplitude project (project settings, API keys) and its **data region** (US or EU). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `amplitude_list_events` | read | List events |
| `amplitude_event_segmentation` | read | Event segmentation |
| `amplitude_funnel_analysis` | read | Funnel analysis |
| `amplitude_retention_analysis` | read | Retention analysis |
| `amplitude_active_user_counts` | read | Active or new user counts |
| `amplitude_session_length_distribution` | read | Session length distribution |
| `amplitude_average_session_length` | read | Average session length |
| `amplitude_revenue_ltv` | read | Revenue LTV |
| `amplitude_property_composition` | read | Property composition |
| `amplitude_search_users` | read | Search users |
| `amplitude_user_activity` | read | User activity |
| `amplitude_get_chart_results` | read | Get saved chart results |
| `amplitude_usage_status` | meta | Usage status (free-tier meter) |
| `amplitude_request_feature` | meta | Request a missing feature |
| `amplitude_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `amplitude_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/amplitude/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `amplitude_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `amplitude_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `amplitude_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
