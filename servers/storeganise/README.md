# Storeganise MCP by usefulapi

Use your [Storeganise](https://www.storeganise.com) account from Claude, Cursor, or any MCP client. Read sites, storage units, customers and invoices, plus the public and admin settings. It cannot change data. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://storeganise.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://storeganise.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http storeganise https://storeganise.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=storeganise&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fstoreganise.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "storeganise": {
      "url": "https://storeganise.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Storeganise credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/storeganise/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Storeganise account** (the business code, for example acme) and an **API key** (Developer settings → API keys in Storeganise). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `storeganise_get_settings` | read | Get site settings |
| `storeganise_get_admin_settings` | read | Get admin settings |
| `storeganise_list_sites` | read | List sites |
| `storeganise_get_site` | read | Get site |
| `storeganise_list_units` | read | List units |
| `storeganise_list_users` | read | List customers |
| `storeganise_get_user` | read | Get customer |
| `storeganise_list_invoices` | read | List invoices |
| `storeganise_usage_status` | meta | Usage status (free-tier meter) |
| `storeganise_request_feature` | meta | Request a missing feature |
| `storeganise_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `storeganise_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/storeganise/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `storeganise_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `storeganise_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `storeganise_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
