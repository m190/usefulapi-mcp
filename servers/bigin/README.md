# Bigin MCP by usefulapi

Use your [Bigin](https://www.zoho.com/bigin/) account from Claude, Cursor, or any MCP client. Read and search contacts, companies, deals, products, tasks, events and calls, and create or update records when you ask. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://bigin.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://bigin.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http bigin https://bigin.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=bigin&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbigin.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "bigin": {
      "url": "https://bigin.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Bigin account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/bigin/

<!-- connect:end (generated above, edit below) -->

On first connect you pick your Zoho data center, sign in to Bigin and approve access. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `bigin_get_org` | read | Get organization |
| `bigin_list_records` | read | List records |
| `bigin_get_record` | read | Get a record |
| `bigin_search_records` | read | Search records |
| `bigin_create_records` | **write** | Create records |
| `bigin_update_record` | **write** | Update a record |
| `bigin_usage_status` | meta | Usage status (free-tier meter) |
| `bigin_request_feature` | meta | Request a missing feature |
| `bigin_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `bigin_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/bigin/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `bigin_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `bigin_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `bigin_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
