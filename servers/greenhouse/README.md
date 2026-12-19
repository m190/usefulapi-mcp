# Greenhouse MCP by usefulapi

Use your [Greenhouse](https://www.greenhouse.com) account from Claude, Cursor, or any MCP client. Read jobs, candidates, applications, interviews, scorecards and offers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://greenhouse.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://greenhouse.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http greenhouse https://greenhouse.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=greenhouse&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fgreenhouse.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "greenhouse": {
      "url": "https://greenhouse.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Greenhouse credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/greenhouse/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Greenhouse Client ID**, a **Greenhouse Client Secret** and an optional **acting user id** (the Client ID and Secret come from a Harvest V3 (OAuth) credential under Configure → Dev Center → API Credential Management). The server validates the credential and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `greenhouse_list_jobs` | read | List jobs |
| `greenhouse_list_departments` | read | List departments |
| `greenhouse_list_offices` | read | List offices |
| `greenhouse_list_application_stages` | read | List application stages |
| `greenhouse_list_rejection_reasons` | read | List rejection reasons |
| `greenhouse_list_sources` | read | List sources |
| `greenhouse_list_users` | read | List users |
| `greenhouse_list_candidates` | read | List candidates |
| `greenhouse_search_candidates` | read | Search candidates |
| `greenhouse_list_applications` | read | List applications |
| `greenhouse_search_applications` | read | Search applications |
| `greenhouse_list_scorecards` | read | List scorecards |
| `greenhouse_list_interviews` | read | List interviews |
| `greenhouse_list_offers` | read | List offers |
| `greenhouse_usage_status` | meta | Usage status (free-tier meter) |
| `greenhouse_request_feature` | meta | Request a missing feature |
| `greenhouse_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `greenhouse_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/greenhouse/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `greenhouse_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `greenhouse_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `greenhouse_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
