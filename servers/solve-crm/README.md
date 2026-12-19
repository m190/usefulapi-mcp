# Solve360 MCP by usefulapi

Use your [Solve360](https://solve360.com) account from Claude, Cursor, or any MCP client. It can search and read contacts, companies, project blogs and tickets, create and update them, and add notes, tasks and comments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://solve-crm.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://solve-crm.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http solve-crm https://solve-crm.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=solve-crm&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsolve-crm.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "solve-crm": {
      "url": "https://solve-crm.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Solve360 credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/solve-crm/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Solve user email** and your **Solve API Token** (Settings > My Account > API Token in Solve). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `solve360_list_records` | read | List records |
| `solve360_get_record` | read | Get a record |
| `solve360_list_categories` | read | List category tags |
| `solve360_list_fields` | read | List fields |
| `solve360_list_ownership` | read | List users and groups |
| `solve360_create_record` | **write** | Create a record |
| `solve360_update_record` | **write** | Update a record |
| `solve360_add_activity` | **write** | Add an activity |
| `solve360_usage_status` | meta | Usage status (free-tier meter) |
| `solve360_request_feature` | meta | Request a missing feature |
| `solve360_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `solve360_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/solve-crm/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `solve360_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `solve360_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `solve360_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
