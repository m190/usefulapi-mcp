# Actito MCP by usefulapi

Use your [Actito](https://www.actito.com) account from Claude, Cursor, or any MCP client. It can read entities, profile tables, profiles and email campaign click results. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://actito.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://actito.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http actito https://actito.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=actito&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Factito.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "actito": {
      "url": "https://actito.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Actito credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/actito/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **API environment** (shown when viewing the API key) and **Actito API key** (for an API user created by a license administrator in License configuration → API accesses with the required read rights). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `actito_list_entities` | read | List Actito entities |
| `actito_get_entity` | read | Get an Actito entity |
| `actito_list_profile_tables` | read | List profile tables |
| `actito_get_profile_table` | read | Get a profile table definition |
| `actito_search_profiles` | read | Search Actito profiles |
| `actito_get_profile` | read | Get an Actito profile |
| `actito_get_email_campaign_click_results` | read | Get email campaign click results |
| `actito_usage_status` | meta | Usage status (free-tier meter) |
| `actito_request_feature` | meta | Request a missing feature |
| `actito_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `actito_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/actito/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `actito_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `actito_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `actito_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
