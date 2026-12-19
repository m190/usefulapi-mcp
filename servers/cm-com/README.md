# CM.com MCP by usefulapi

Use your [CM.com](https://www.cm.com) account from Claude, Cursor, or any MCP client. It can read messaging transactions and send one SMS to one phone number. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://cm-com.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://cm-com.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http cm-com https://cm-com.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=cm-com&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcm-com.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "cm-com": {
      "url": "https://cm-com.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your CM.com credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/cm-com/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **CM.com product token** (in Channels → API Access and Settings → Authentication). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `cmcom_list_transactions` | read | List messaging transactions |
| `cmcom_send_sms` | **write** | Send one SMS |
| `cmcom_usage_status` | meta | Usage status (free-tier meter) |
| `cmcom_request_feature` | meta | Request a missing feature |
| `cmcom_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `cmcom_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/cm-com/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `cmcom_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `cmcom_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `cmcom_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
