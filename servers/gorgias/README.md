# Gorgias MCP by usefulapi

Use your [Gorgias](https://www.gorgias.com) account from Claude, Cursor, or any MCP client. Read tickets, messages, customers, users, macros and tags. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://gorgias.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://gorgias.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http gorgias https://gorgias.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=gorgias&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fgorgias.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "gorgias": {
      "url": "https://gorgias.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Gorgias credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/gorgias/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Gorgias account subdomain** (the part before .gorgias.com), your **account email**, and a **Private app API key** (Settings → REST API). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `gorgias_get_account` | read | Get account |
| `gorgias_list_tickets` | read | List tickets |
| `gorgias_get_ticket` | read | Get a ticket |
| `gorgias_list_messages` | read | List messages |
| `gorgias_list_customers` | read | List customers |
| `gorgias_get_customer` | read | Get a customer |
| `gorgias_search` | read | Search |
| `gorgias_list_users` | read | List users |
| `gorgias_list_macros` | read | List macros |
| `gorgias_list_tags` | read | List tags |
| `gorgias_add_ticket_tags` | **write** | Add tags to a ticket |
| `gorgias_update_ticket` | **write** | Update a ticket |
| `gorgias_add_internal_note` | **write** | Add an internal note |
| `gorgias_send_reply` | **write** | Send a reply to a customer |
| `gorgias_usage_status` | meta | Usage status (free-tier meter) |
| `gorgias_request_feature` | meta | Request a missing feature |
| `gorgias_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `gorgias_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/gorgias/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `gorgias_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `gorgias_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `gorgias_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
