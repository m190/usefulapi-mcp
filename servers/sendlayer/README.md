# SendLayer MCP by usefulapi

Use your [SendLayer](https://sendlayer.com) account from Claude, Cursor, or any MCP client. Send real emails, check delivery events and manage webhooks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sendlayer.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sendlayer.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sendlayer https://sendlayer.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sendlayer&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsendlayer.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sendlayer": {
      "url": "https://sendlayer.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your SendLayer credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sendlayer/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **SendLayer API key** (SendLayer app, section API keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sendlayer_get_events` | read | Get email events |
| `sendlayer_list_webhooks` | read | List webhooks |
| `sendlayer_send_email` | **write** | Send an email |
| `sendlayer_create_webhook` | **write** | Create a webhook |
| `sendlayer_delete_webhook` | **write** | Delete a webhook |
| `sendlayer_usage_status` | meta | Usage status (free-tier meter) |
| `sendlayer_request_feature` | meta | Request a missing feature |
| `sendlayer_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sendlayer_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sendlayer/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sendlayer_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sendlayer_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sendlayer_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
