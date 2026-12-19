# Expensify MCP by usefulapi

Use your [Expensify](https://www.expensify.com) account from Claude, Cursor, or any MCP client. It reads policies and exports reports, and it can create expenses for an employee. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://expensify.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://expensify.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http expensify https://expensify.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=expensify&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fexpensify.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "expensify": {
      "url": "https://expensify.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Expensify credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/expensify/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **partnerUserID** and a **partnerUserSecret** (create the pair at expensify.com/tools/integrations; the secret is shown only once). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `expensify_list_policies` | read | List policies |
| `expensify_get_policies` | read | Get policies |
| `expensify_export_reports` | read | Export reports |
| `expensify_download_export` | read | Download export file |
| `expensify_create_expense` | **write** | Create an expense |
| `expensify_create_expenses` | **write** | Create expenses in bulk |
| `expensify_usage_status` | meta | Usage status (free-tier meter) |
| `expensify_request_feature` | meta | Request a missing feature |
| `expensify_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `expensify_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/expensify/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `expensify_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `expensify_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `expensify_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
