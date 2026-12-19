# Inxmail MCP by usefulapi

Use your [Inxmail](https://www.inxmail.com) account from Claude, Cursor, or any MCP client. Read mailing lists, mailings, recipients and campaign performance through the legacy Inxmail Professional REST API. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://inxmail.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://inxmail.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http inxmail https://inxmail.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=inxmail&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Finxmail.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "inxmail": {
      "url": "https://inxmail.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Inxmail credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/inxmail/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **account alias**, **API key** and **API secret** for the legacy Inxmail Professional API, which Inxmail support issues. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `inxmail_list_lists` | read | List Inxmail mailing lists |
| `inxmail_list_mailings` | read | List Inxmail mailings |
| `inxmail_list_recipients` | read | List Inxmail recipients |
| `inxmail_campaign_performance_report` | read | Inxmail campaign performance report |
| `inxmail_usage_status` | meta | Usage status (free-tier meter) |
| `inxmail_request_feature` | meta | Request a missing feature |
| `inxmail_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `inxmail_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/inxmail/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `inxmail_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `inxmail_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `inxmail_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
