# MiniCRM MCP by usefulapi

Use your [MiniCRM](https://www.minicrm.hu) account from Claude, Cursor, or any MCP client. Search contacts, read contacts and tasks, and create and update them. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://minicrm.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://minicrm.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http minicrm https://minicrm.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=minicrm&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fminicrm.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "minicrm": {
      "url": "https://minicrm.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your MiniCRM credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/minicrm/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **MiniCRM System ID** (the code in your MiniCRM address) and a **MiniCRM API key** (created in the MiniCRM API settings). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `minicrm_search_contacts` | read | Search contacts |
| `minicrm_get_contact` | read | Get a contact |
| `minicrm_list_tasks` | read | List tasks of a project |
| `minicrm_get_task` | read | Get a task |
| `minicrm_create_contact` | **write** | Create a contact |
| `minicrm_update_contact` | **write** | Update a contact |
| `minicrm_create_task` | **write** | Create a task |
| `minicrm_update_task` | **write** | Update a task |
| `minicrm_usage_status` | meta | Usage status (free-tier meter) |
| `minicrm_request_feature` | meta | Request a missing feature |
| `minicrm_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `minicrm_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/minicrm/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `minicrm_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `minicrm_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `minicrm_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
