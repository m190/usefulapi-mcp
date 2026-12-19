# Maileroo MCP by usefulapi

Use your [Maileroo](https://maileroo.com) account from Claude, Cursor, or any MCP client. Send and schedule e-mails, cancel scheduled ones, and read plan and sending usage. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://maileroo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://maileroo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http maileroo https://maileroo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=maileroo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmaileroo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "maileroo": {
      "url": "https://maileroo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Maileroo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/maileroo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **sending key** (Maileroo → Domains → your domain → Sending Keys), an **account API key** that starts with roo_, or both. For an application-scoped sending key, you can also give its **domain** (optional). Give at least one key. The server validates each key and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `maileroo_list_scheduled_emails` | read | List scheduled emails |
| `maileroo_send_email` | **write** | Send an email |
| `maileroo_send_templated_email` | **write** | Send a templated email |
| `maileroo_cancel_scheduled_email` | **write** | Cancel a scheduled email |
| `maileroo_get_account` | read | Get account, plan and usage |
| `maileroo_usage_status` | meta | Usage status (free-tier meter) |
| `maileroo_request_feature` | meta | Request a missing feature |
| `maileroo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `maileroo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/maileroo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `maileroo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `maileroo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `maileroo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
