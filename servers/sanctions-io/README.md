# sanctions.io MCP by usefulapi

Use your [sanctions.io](https://www.sanctions.io) account from Claude, Cursor, or any MCP client. Screen names against sanctions, PEP and watchlists, and list the screening sources. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sanctions-io.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sanctions-io.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sanctions-io https://sanctions-io.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sanctions-io&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsanctions-io.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sanctions-io": {
      "url": "https://sanctions-io.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your sanctions.io credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sanctions-io/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **sanctions.io API token** (from the portal at app.sanctions.io, after you sign up for a trial). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sanctionsio_list_sources` | read | List screening sources |
| `sanctionsio_screen` | read | Screen a name |
| `sanctionsio_usage_status` | meta | Usage status (free-tier meter) |
| `sanctionsio_request_feature` | meta | Request a missing feature |
| `sanctionsio_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sanctionsio_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sanctions-io/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sanctionsio_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sanctionsio_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sanctionsio_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
