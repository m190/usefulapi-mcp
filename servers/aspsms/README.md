# ASPSMS MCP by usefulapi

Use your [ASPSMS](https://www.aspsms.com) account from Claude, Cursor, or any MCP client. It checks credits and delivery status, sends SMS, and unlocks sender numbers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://aspsms.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://aspsms.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http aspsms https://aspsms.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=aspsms&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Faspsms.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "aspsms": {
      "url": "https://aspsms.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ASPSMS credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/aspsms/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **ASPSMS Userkey** and **ASPSMS password** (the Userkey and password of your ASPSMS account). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `aspsms_check_credits` | read | Check credits |
| `aspsms_inquire_delivery_notifications` | read | Inquire delivery notifications |
| `aspsms_send_sms` | **write** | Send SMS |
| `aspsms_unlock_originator` | **write** | Unlock originator |
| `aspsms_usage_status` | meta | Usage status (free-tier meter) |
| `aspsms_request_feature` | meta | Request a missing feature |
| `aspsms_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `aspsms_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/aspsms/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `aspsms_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `aspsms_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `aspsms_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
