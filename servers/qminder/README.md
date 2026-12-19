# Qminder MCP by usefulapi

Use your [Qminder](https://qminder.com) account from Claude, Cursor, or any MCP client. Read locations, lines, desks, staff and tickets, and run queue actions such as adding a visitor or calling a ticket. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://qminder.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://qminder.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http qminder https://qminder.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=qminder&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fqminder.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "qminder": {
      "url": "https://qminder.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Qminder credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/qminder/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Qminder API key** (an admin creates it under Organization Settings → Developer Tools). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `qminder_list_locations` | read | List locations |
| `qminder_get_location` | read | Get location |
| `qminder_list_lines` | read | List lines |
| `qminder_get_line` | read | Get line |
| `qminder_list_desks` | read | List desks |
| `qminder_list_location_users` | read | List users of a location |
| `qminder_get_user` | read | Get user |
| `qminder_get_user_lines` | read | Get lines selected by a user |
| `qminder_search_tickets` | read | Search tickets |
| `qminder_count_tickets` | read | Count tickets |
| `qminder_get_ticket` | read | Get ticket |
| `qminder_get_ticket_messages` | read | Get ticket messages |
| `qminder_create_ticket` | **write** | Add a visitor to a queue |
| `qminder_call_ticket` | **write** | Call a ticket |
| `qminder_mark_ticket_served` | **write** | Mark a ticket as served |
| `qminder_mark_ticket_no_show` | **write** | Mark a ticket as no-show |
| `qminder_remove_ticket_from_queue` | **write** | Remove a ticket from the queue |
| `qminder_enable_line` | **write** | Enable a line |
| `qminder_disable_line` | **write** | Disable a line |
| `qminder_usage_status` | meta | Usage status (free-tier meter) |
| `qminder_request_feature` | meta | Request a missing feature |
| `qminder_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `qminder_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/qminder/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `qminder_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `qminder_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `qminder_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
