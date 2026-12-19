# ScrapeNinja MCP by usefulapi

https://scrapeninja.usefulapi.io/mcp

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://scrapeninja.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http scrapeninja https://scrapeninja.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=scrapeninja&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fscrapeninja.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "scrapeninja": {
      "url": "https://scrapeninja.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ScrapeNinja credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/scrapeninja/

<!-- connect:end (generated above, edit below) -->

Connect with a subscribed APIRoad or RapidAPI key. Connecting requires explicit approval for one potentially billable test of https://example.com. Every later page request also requires confirmation.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `scrapeninja_scrape_page` | **write** | Scrape a page with ScrapeNinja |
| `scrapeninja_render_page` | **write** | Render a page with ScrapeNinja |
| `scrapeninja_usage_status` | meta | Usage status (free-tier meter) |
| `scrapeninja_request_feature` | meta | Request a missing feature |
| `scrapeninja_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `scrapeninja_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/scrapeninja/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `scrapeninja_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `scrapeninja_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `scrapeninja_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License
