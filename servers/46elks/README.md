# 46elks MCP by usefulapi

Use your [46elks](https://www.46elks.com) account from Claude, Cursor, or any MCP client. Read account details, phone numbers, SMS and call history, and send an SMS to one recipient. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://46elks.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://46elks.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http 46elks https://46elks.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=46elks&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2F46elks.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "46elks": {
      "url": "https://46elks.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your 46elks credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/46elks/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **46elks API username** and **API password**, created for integrations in your 46elks account (not your website login password). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `46elks_get_account` | read | Get account details |
| `46elks_list_numbers` | read | List phone numbers |
| `46elks_list_sms` | read | List SMS history |
| `46elks_get_sms` | read | Get an SMS |
| `46elks_list_calls` | read | List call history |
| `46elks_get_call` | read | Get a call |
| `46elks_send_sms` | **write** | Send one SMS |
| `46elks_sms_activity_report` | read | SMS activity report |
| `46elks_usage_status` | meta | Usage status (free-tier meter) |
| `46elks_request_feature` | meta | Request a missing feature |
| `46elks_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `46elks_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/46elks/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `46elks_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `46elks_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `46elks_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
