# Smstools MCP by usefulapi

Use your [Smstools](https://smsgatewayapi.com) account from Claude, Cursor, or any MCP client. Read your SMS credit balance, sender IDs, sent messages and inbox replies, and send SMS that use your credits. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://smstools.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://smstools.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http smstools https://smstools.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=smstools&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsmstools.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "smstools": {
      "url": "https://smstools.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Smstools credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/smstools/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Smstools API client ID** and **API client secret** (Developer → API & Webhooks → API credentials; the secret starts with cs_ and is shown only once). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `smstools_get_balance` | read | Get SMS credit balance |
| `smstools_get_account` | read | Get account details |
| `smstools_list_sender_ids` | read | List sender IDs |
| `smstools_get_message` | read | Get a message by ID |
| `smstools_list_sent_messages` | read | List sent messages |
| `smstools_list_inbox_messages` | read | List inbox messages |
| `smstools_send_sms` | **write** | Send an SMS |
| `smstools_send_voice_message` | **write** | Send a voice message |
| `smstools_usage_status` | meta | Usage status (free-tier meter) |
| `smstools_request_feature` | meta | Request a missing feature |
| `smstools_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `smstools_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/smstools/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `smstools_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `smstools_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `smstools_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
