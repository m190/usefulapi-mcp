# Prospeo MCP by usefulapi

Use your [Prospeo](https://prospeo.io) account from Claude, Cursor, or any MCP client. Check credits, look up search values, search people and companies, and enrich them with work emails, mobile numbers and company profiles. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://prospeo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://prospeo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http prospeo https://prospeo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=prospeo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fprospeo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "prospeo": {
      "url": "https://prospeo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Prospeo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/prospeo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Prospeo API key** (Prospeo dashboard → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `prospeo_account_information` | read | Show account and credits |
| `prospeo_search_suggestions` | read | Look up valid search values |
| `prospeo_search_person` | **write** | Search people |
| `prospeo_search_company` | **write** | Search companies |
| `prospeo_enrich_person` | **write** | Enrich one person |
| `prospeo_bulk_enrich_person` | **write** | Enrich up to 50 people |
| `prospeo_enrich_company` | **write** | Enrich one company |
| `prospeo_bulk_enrich_company` | **write** | Enrich up to 50 companies |
| `prospeo_usage_status` | meta | Usage status (free-tier meter) |
| `prospeo_request_feature` | meta | Request a missing feature |
| `prospeo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `prospeo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/prospeo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `prospeo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `prospeo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `prospeo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
