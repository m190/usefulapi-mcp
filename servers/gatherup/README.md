# GatherUp MCP by usefulapi

Use your [GatherUp](https://gatherup.com) account from Claude, Cursor, or any MCP client. The server reads your locations, online reviews, ratings and feedback, and can post a public reply to a review. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://gatherup.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://gatherup.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http gatherup https://gatherup.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=gatherup&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fgatherup.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "gatherup": {
      "url": "https://gatherup.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your GatherUp credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/gatherup/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Bearer token** and the **clientId** from GatherUp → Account Owner Details, and, for an agency account only, an optional **agent number** that selects one client. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `gatherup_list_businesses` | read | List businesses |
| `gatherup_get_business` | read | Get a business |
| `gatherup_search_businesses` | read | Search businesses |
| `gatherup_list_agency_clients` | read | List agency clients |
| `gatherup_get_review_links` | read | Get review links |
| `gatherup_list_reviews` | read | List online reviews |
| `gatherup_get_review_sources` | read | Get review sources |
| `gatherup_get_monthly_review_counts` | read | Get monthly review counts |
| `gatherup_get_overall_rating` | read | Get overall rating |
| `gatherup_get_smart_insight` | read | Get smart insight |
| `gatherup_reply_to_review` | **write** | Reply to an online review |
| `gatherup_list_customers` | read | List customers |
| `gatherup_get_customer` | read | Get a customer |
| `gatherup_get_customer_feedback` | read | Get a customer's feedback |
| `gatherup_get_feedback_request_count` | read | Count feedback requests |
| `gatherup_get_survey_results` | read | Get survey results |
| `gatherup_usage_status` | meta | Usage status (free-tier meter) |
| `gatherup_request_feature` | meta | Request a missing feature |
| `gatherup_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `gatherup_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/gatherup/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `gatherup_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `gatherup_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `gatherup_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
