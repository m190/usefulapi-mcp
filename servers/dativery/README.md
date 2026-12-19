# Dativery MCP by usefulapi

Use your [Dativery](https://dativery.com) account from Claude, Cursor, or any MCP client. Read, count and write rows of the accounting database that the Dativery Agent exposes on your computer, such as POHODA. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://dativery.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://dativery.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http dativery https://dativery.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=dativery&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdativery.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "dativery": {
      "url": "https://dativery.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Dativery credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/dativery/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **X-Link-Authorization value** from the Dativery Agent's user invitation (it starts with `Basic`; the Agent must stay running), one **table name** your accounting app has, such as `FA`, and the **primary key column** if it is not `ID`. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `dativery_list_rows` | read | List table rows |
| `dativery_get_row` | read | Get one row |
| `dativery_count_by_column` | read | Count rows by a column |
| `dativery_save_row` | **write** | Create or update one row |
| `dativery_update_row` | **write** | Update one row |
| `dativery_usage_status` | meta | Usage status (free-tier meter) |
| `dativery_request_feature` | meta | Request a missing feature |
| `dativery_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `dativery_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/dativery/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `dativery_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `dativery_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `dativery_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
