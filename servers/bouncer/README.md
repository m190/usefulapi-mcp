# Bouncer MCP by usefulapi

Use your [Bouncer](https://www.usebouncer.com) account from Claude, Cursor, or any MCP client. Check single emails and domains in real time, or run batch verifications and read the results. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://bouncer.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://bouncer.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http bouncer https://bouncer.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=bouncer&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbouncer.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "bouncer": {
      "url": "https://bouncer.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Bouncer credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/bouncer/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Bouncer API key** (Bouncer → API → Generate API Key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `bouncer_get_credits` | read | Get credit balance |
| `bouncer_verify_email` | read | Verify one email |
| `bouncer_verify_domain` | read | Verify a domain |
| `bouncer_verify_emails_sync` | **write** | Verify emails (synchronous batch) |
| `bouncer_create_batch` | **write** | Start a batch verification |
| `bouncer_get_batch` | read | Get batch status |
| `bouncer_get_batch_results` | read | Get batch results |
| `bouncer_finish_batch` | **write** | Finish a batch |
| `bouncer_usage_status` | meta | Usage status (free-tier meter) |
| `bouncer_request_feature` | meta | Request a missing feature |
| `bouncer_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `bouncer_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/bouncer/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `bouncer_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `bouncer_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `bouncer_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
