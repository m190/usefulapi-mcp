# Kickbox MCP by usefulapi

Use your [Kickbox](https://kickbox.com) account from Claude, Cursor, or any MCP client. Verify e-mail addresses one at a time, in groups of up to 10 or as batch jobs, and check whether a domain is disposable. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://kickbox.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://kickbox.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http kickbox https://kickbox.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=kickbox&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fkickbox.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "kickbox": {
      "url": "https://kickbox.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Kickbox credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/kickbox/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Kickbox API key** (API → Manage Keys, with the Verify and Batch permissions) and your **account region** (standard or EU only). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `kickbox_verify_email` | **write** | Verify an e-mail address |
| `kickbox_verify_emails` | **write** | Verify up to 10 e-mail addresses |
| `kickbox_start_batch_verification` | **write** | Start a batch verification job |
| `kickbox_get_batch_status` | read | Get batch job status |
| `kickbox_get_batch_results` | read | Get batch job results |
| `kickbox_check_disposable_domain` | read | Check for a disposable e-mail domain |
| `kickbox_usage_status` | meta | Usage status (free-tier meter) |
| `kickbox_request_feature` | meta | Request a missing feature |
| `kickbox_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `kickbox_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/kickbox/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `kickbox_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `kickbox_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `kickbox_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
