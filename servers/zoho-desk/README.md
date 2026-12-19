# Zoho Desk MCP by usefulapi

Use your [Zoho Desk](https://www.zoho.com/desk/) account from Claude, Cursor, or any MCP client. Search tickets, read contacts and accounts, and create tickets, update them and add comments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://zoho-desk.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://zoho-desk.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http zoho-desk https://zoho-desk.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=zoho-desk&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fzoho-desk.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "zoho-desk": {
      "url": "https://zoho-desk.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Zoho Desk account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/zoho-desk/

<!-- connect:end (generated above, edit below) -->

On first connect you choose your Zoho data center, sign in to Zoho Desk and approve access. The server stores the access per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `zohodesk_get_organization` | read | Get organization |
| `zohodesk_list_departments` | read | List departments |
| `zohodesk_list_agents` | read | List agents |
| `zohodesk_list_tickets` | read | List tickets |
| `zohodesk_get_ticket` | read | Get a ticket |
| `zohodesk_search_tickets` | read | Search tickets |
| `zohodesk_list_ticket_comments` | read | List ticket comments |
| `zohodesk_list_contacts` | read | List contacts |
| `zohodesk_get_contact` | read | Get a contact |
| `zohodesk_list_accounts` | read | List accounts |
| `zohodesk_get_account` | read | Get an account |
| `zohodesk_create_ticket` | **write** | Create a ticket |
| `zohodesk_update_ticket` | **write** | Update a ticket |
| `zohodesk_add_ticket_comment` | **write** | Add a ticket comment |
| `zohodesk_usage_status` | meta | Usage status (free-tier meter) |
| `zohodesk_request_feature` | meta | Request a missing feature |
| `zohodesk_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `zohodesk_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/zoho-desk/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `zohodesk_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `zohodesk_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `zohodesk_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
