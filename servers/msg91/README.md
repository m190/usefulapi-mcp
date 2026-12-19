# MSG91 MCP by usefulapi

Use your [MSG91](https://msg91.com) account from Claude, Cursor, or any MCP client. Read SMS templates, delivery logs and analytics, and send SMS or one-time codes to real phone numbers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://msg91.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://msg91.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http msg91 https://msg91.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=msg91&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmsg91.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "msg91": {
      "url": "https://msg91.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your MSG91 credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/msg91/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **MSG91 authkey** (MSG91 → your account → API / authkey section). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `msg91_list_sms_templates` | read | List SMS templates |
| `msg91_get_sms_template_versions` | read | Get SMS template versions |
| `msg91_get_sms_logs` | read | Get SMS delivery logs |
| `msg91_get_sms_analytics` | read | Get SMS analytics |
| `msg91_get_otp_logs` | read | Get OTP logs |
| `msg91_get_otp_analytics` | read | Get OTP analytics |
| `msg91_send_sms` | **write** | Send SMS (paid) |
| `msg91_send_otp` | **write** | Send OTP (paid) |
| `msg91_resend_otp` | **write** | Resend OTP (paid) |
| `msg91_verify_otp` | **write** | Verify OTP |
| `msg91_usage_status` | meta | Usage status (free-tier meter) |
| `msg91_request_feature` | meta | Request a missing feature |
| `msg91_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `msg91_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/msg91/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `msg91_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `msg91_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `msg91_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
