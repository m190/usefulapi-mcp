# Foxentry MCP by usefulapi

Use your [Foxentry](https://foxentry.com) account from Claude, Cursor, or any MCP client. Validate companies, e-mail addresses, addresses, names and phone numbers, and suggest matches for companies, e-mail addresses and addresses. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://foxentry.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://foxentry.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http foxentry https://foxentry.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=foxentry&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffoxentry.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "foxentry": {
      "url": "https://foxentry.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Foxentry credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/foxentry/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Foxentry API key** (app.foxentry.com → your project of type Application / API → **Settings → API keys**; do not restrict the key to IP addresses). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `foxentry_validate_company` | read | Validate company data |
| `foxentry_search_company` | read | Search companies |
| `foxentry_get_company` | read | Get company data |
| `foxentry_validate_email` | read | Validate e-mail address |
| `foxentry_search_email` | read | Search e-mail addresses |
| `foxentry_validate_location` | read | Validate address |
| `foxentry_search_location` | read | Search addresses |
| `foxentry_get_location` | read | Get address data |
| `foxentry_localize_location` | read | Find addresses near coordinates |
| `foxentry_validate_name` | read | Validate person name |
| `foxentry_validate_phone` | read | Validate phone number |
| `foxentry_search_phone` | read | Search phone prefixes |
| `foxentry_usage_status` | meta | Usage status (free-tier meter) |
| `foxentry_request_feature` | meta | Request a missing feature |
| `foxentry_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `foxentry_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/foxentry/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `foxentry_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `foxentry_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `foxentry_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
