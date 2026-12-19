# sipgate MCP by usefulapi

Use your [sipgate](https://www.sipgate.com) account from Claude, Cursor, or any MCP client. Read account details, users, phone numbers, and call history. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sipgate.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sipgate.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sipgate https://sipgate.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sipgate&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsipgate.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sipgate": {
      "url": "https://sipgate.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your sipgate credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sipgate/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **PAT token ID** and **PAT token secret** (create a Personal Access Token in sipgate → Settings → Personal Access Tokens, with account:read, users:read, numbers:read, and history:read scopes). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sipgate_get_account` | read | Get sipgate account |
| `sipgate_list_users` | read | List sipgate users |
| `sipgate_list_numbers` | read | List sipgate numbers |
| `sipgate_list_history` | read | List sipgate call history |
| `sipgate_call_activity_report` | read | Summarize sipgate call activity |
| `sipgate_usage_status` | meta | Usage status (free-tier meter) |
| `sipgate_request_feature` | meta | Request a missing feature |
| `sipgate_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sipgate_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sipgate/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sipgate_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sipgate_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sipgate_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
