# Jitbit MCP by usefulapi

Use your [Jitbit](https://www.jitbit.com) account from Claude, Cursor, or any MCP client. Search and read tickets, their comments and knowledge base articles, and create, reply to or close tickets. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://jitbit-helpdesk.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://jitbit-helpdesk.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http jitbit-helpdesk https://jitbit-helpdesk.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=jitbit-helpdesk&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fjitbit-helpdesk.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "jitbit-helpdesk": {
      "url": "https://jitbit-helpdesk.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Jitbit credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/jitbit-helpdesk/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Jitbit account** (the part before .jitbit.com, for example acme) and a **Jitbit user token** (/User/Token in your helpdesk). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `jitbit_list_tickets` | read | List tickets |
| `jitbit_get_ticket` | read | Get ticket |
| `jitbit_list_ticket_comments` | read | List ticket comments |
| `jitbit_list_ticket_attachments` | read | List ticket attachments |
| `jitbit_get_ticket_custom_fields` | read | Get ticket custom fields |
| `jitbit_get_ticket_time_log` | read | Get ticket time log |
| `jitbit_search_tickets` | read | Search tickets |
| `jitbit_get_ticket_stats` | read | Get ticket stats |
| `jitbit_list_categories` | read | List categories |
| `jitbit_list_priorities` | read | List priorities |
| `jitbit_list_comment_templates` | read | List canned responses |
| `jitbit_get_user` | read | Get user |
| `jitbit_find_user_by_email` | read | Find user by email |
| `jitbit_find_user_by_username` | read | Find user by username |
| `jitbit_list_users` | read | List users |
| `jitbit_list_kb_articles` | read | List knowledge base articles |
| `jitbit_get_kb_article` | read | Get knowledge base article |
| `jitbit_create_ticket` | **write** | Create ticket |
| `jitbit_add_comment` | **write** | Add comment |
| `jitbit_update_ticket` | **write** | Update ticket |
| `jitbit_close_ticket` | **write** | Close ticket |
| `jitbit_usage_status` | meta | Usage status (free-tier meter) |
| `jitbit_request_feature` | meta | Request a missing feature |
| `jitbit_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `jitbit_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/jitbit-helpdesk/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `jitbit_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `jitbit_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `jitbit_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
