# Okendo MCP by usefulapi

Use your [Okendo](https://www.okendo.io) account from Claude, Cursor, or any MCP client. It reads your store's reviews, page by page, and opens one review by its id; it cannot change them. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://okendo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://okendo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http okendo https://okendo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=okendo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fokendo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "okendo": {
      "url": "https://okendo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Okendo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/okendo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Okendo User ID** and **API key**. Both are in the Okendo app, in the integration settings section; your account needs Merchant API access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `okendo_list_reviews` | read | List reviews |
| `okendo_get_review` | read | Get a review |
| `okendo_usage_status` | meta | Usage status (free-tier meter) |
| `okendo_request_feature` | meta | Request a missing feature |
| `okendo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `okendo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/okendo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `okendo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `okendo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `okendo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
