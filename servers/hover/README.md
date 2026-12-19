# Hover MCP by usefulapi

Use your [Hover](https://hover.to) account from Claude, Cursor, or any MCP client. Read jobs, models, measurements, capture requests, users and the organization. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://hover.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hover.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hover https://hover.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hover&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhover.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hover": {
      "url": "https://hover.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you enter your own Hover app's client ID and secret, then sign in with your Hover account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hover/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to Hover and approve access, using the **OAuth Client ID** and **Client Secret** of your own Hover integration (a team admin creates it under Settings > Developer > Create New Integration, then clicks Reset to show the Client Secret). The server stores the access per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hover_list_jobs` | read | List jobs |
| `hover_get_job` | read | Get job |
| `hover_get_model_measurements` | read | Get model measurements |
| `hover_list_capture_requests` | read | List capture requests |
| `hover_list_users` | read | List users |
| `hover_get_organization` | read | Get organization |
| `hover_usage_status` | meta | Usage status (free-tier meter) |
| `hover_request_feature` | meta | Request a missing feature |
| `hover_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hover_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hover/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hover_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hover_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hover_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
