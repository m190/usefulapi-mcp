# mailfloss MCP by usefulapi

Use your [mailfloss](https://mailfloss.com) account from Claude, Cursor, or any MCP client. It verifies email addresses one at a time or in batches, and it reads job, usage and platform connection data. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mailfloss.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mailfloss.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mailfloss https://mailfloss.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mailfloss&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmailfloss.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mailfloss": {
      "url": "https://mailfloss.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your mailfloss credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mailfloss/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **mailfloss API key**, created under Developers → API keys in the mailfloss dashboard. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mailfloss_verify_email` | **write** | Verify one email (1 credit) |
| `mailfloss_start_batch_verification` | **write** | Start batch verification (1 credit per address) |
| `mailfloss_get_batch_status` | read | Get batch job status |
| `mailfloss_get_batch_results` | read | Get batch job results |
| `mailfloss_cancel_batch` | **write** | Cancel a batch job |
| `mailfloss_list_jobs` | read | List verification jobs |
| `mailfloss_get_job` | read | Get a verification job |
| `mailfloss_get_usage_report` | read | Get usage report |
| `mailfloss_get_organization` | read | Get organization |
| `mailfloss_get_account` | read | Get account |
| `mailfloss_list_integrations` | read | List email platforms |
| `mailfloss_get_integration` | read | Get an email platform |
| `mailfloss_get_connection` | read | Get an email platform connection |
| `mailfloss_test_connection` | **write** | Test an email platform connection |
| `mailfloss_list_keywords` | read | List keyword rules |
| `mailfloss_usage_status` | meta | Usage status (free-tier meter) |
| `mailfloss_request_feature` | meta | Request a missing feature |
| `mailfloss_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mailfloss_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mailfloss/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mailfloss_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mailfloss_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mailfloss_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
