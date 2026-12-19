# Walletap MCP by usefulapi

Use your [Walletap](https://walletap.com) account from Claude, Cursor, or any MCP client. Read pass templates and passes, and issue, update, stamp or notify Apple and Google Wallet passes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://walletap.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://walletap.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http walletap https://walletap.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=walletap&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwalletap.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "walletap": {
      "url": "https://walletap.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Walletap credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/walletap/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Walletap API key** (Settings → API keys; it starts with wtap_sk_). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `walletap_list_templates` | read | List templates |
| `walletap_get_template` | read | Get a template |
| `walletap_get_pass` | read | Get a pass |
| `walletap_list_passes` | read | List a template's passes |
| `walletap_search_passes` | read | Find passes by email or phone |
| `walletap_create_pass` | **write** | Issue a pass |
| `walletap_update_pass` | **write** | Update a pass |
| `walletap_stamp_pass` | **write** | Add or remove stamps |
| `walletap_notify_pass` | **write** | Notify a pass holder |
| `walletap_usage_status` | meta | Usage status (free-tier meter) |
| `walletap_request_feature` | meta | Request a missing feature |
| `walletap_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `walletap_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/walletap/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `walletap_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `walletap_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `walletap_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
