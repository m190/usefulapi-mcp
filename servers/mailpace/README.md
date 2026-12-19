# MailPace MCP by usefulapi

Use your [MailPace](https://mailpace.com) account from Claude, Cursor, or any MCP client. Send transactional email, check delivery status, and manage sending domains and their DNS checks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mailpace.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mailpace.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mailpace https://mailpace.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mailpace&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmailpace.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mailpace": {
      "url": "https://mailpace.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your MailPace credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mailpace/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **MailPace organization API token** (Organization → API Tokens in MailPace) and, optionally, a **MailPace domain API token** (the domain's API Tokens page) to send email. The server validates the organization token and stores both per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mailpace_send_email` | **write** | Send a transactional email |
| `mailpace_get_email_status` | read | Get an email's delivery status |
| `mailpace_list_domains` | read | List sending domains |
| `mailpace_get_domain` | read | Get a sending domain |
| `mailpace_create_domain` | **write** | Create a sending domain |
| `mailpace_update_domain` | **write** | Update a sending domain |
| `mailpace_verify_domain` | **write** | Verify a domain's DNS records |
| `mailpace_usage_status` | meta | Usage status (free-tier meter) |
| `mailpace_request_feature` | meta | Request a missing feature |
| `mailpace_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mailpace_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mailpace/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mailpace_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mailpace_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mailpace_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
