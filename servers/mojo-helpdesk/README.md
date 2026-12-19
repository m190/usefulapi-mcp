# Mojo Helpdesk MCP by usefulapi

Use your [Mojo Helpdesk](https://www.mojohelpdesk.com) account from Claude, Cursor, or any MCP client. Read tickets, comments, queues, users and knowledge base articles, and create or update tickets. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mojo-helpdesk.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mojo-helpdesk.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mojo-helpdesk https://mojo-helpdesk.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mojo-helpdesk&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmojo-helpdesk.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mojo-helpdesk": {
      "url": "https://mojo-helpdesk.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mojo Helpdesk credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mojo-helpdesk/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Mojo Helpdesk API key**, created under **My profile → Security → Dev settings → API keys**. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mojohelpdesk_list_tickets` | read | List tickets |
| `mojohelpdesk_search_tickets` | read | Search tickets |
| `mojohelpdesk_get_ticket` | read | Get a ticket |
| `mojohelpdesk_list_ticket_comments` | read | List ticket comments |
| `mojohelpdesk_list_staff_notes` | read | List staff notes |
| `mojohelpdesk_list_ticket_events` | read | List a ticket's events |
| `mojohelpdesk_list_event_log` | read | List event log entries |
| `mojohelpdesk_list_ticket_tasks` | read | List ticket tasks |
| `mojohelpdesk_list_ticket_attachments` | read | List ticket attachments |
| `mojohelpdesk_list_ticket_queues` | read | List ticket queues |
| `mojohelpdesk_get_ticket_queue` | read | Get a ticket queue |
| `mojohelpdesk_list_ticket_types` | read | List ticket types |
| `mojohelpdesk_list_ticket_forms` | read | List ticket forms |
| `mojohelpdesk_list_teams` | read | List teams |
| `mojohelpdesk_get_team` | read | Get a team |
| `mojohelpdesk_list_groups` | read | List groups |
| `mojohelpdesk_get_group` | read | Get a group |
| `mojohelpdesk_list_agents` | read | List agents |
| `mojohelpdesk_list_users` | read | List users |
| `mojohelpdesk_get_user` | read | Get a user |
| `mojohelpdesk_find_user_by_email` | read | Find a user by e-mail |
| `mojohelpdesk_list_tags` | read | List ticket tags |
| `mojohelpdesk_search_articles` | read | Search knowledge base articles |
| `mojohelpdesk_get_article` | read | Get a knowledge base article |
| `mojohelpdesk_create_ticket` | **write** | Create a ticket |
| `mojohelpdesk_update_ticket` | **write** | Update a ticket |
| `mojohelpdesk_add_ticket_comment` | **write** | Add a comment to a ticket |
| `mojohelpdesk_add_ticket_tag` | **write** | Add a tag to a ticket |
| `mojohelpdesk_remove_ticket_tag` | **write** | Remove a tag from a ticket |
| `mojohelpdesk_usage_status` | meta | Usage status (free-tier meter) |
| `mojohelpdesk_request_feature` | meta | Request a missing feature |
| `mojohelpdesk_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mojohelpdesk_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mojo-helpdesk/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mojohelpdesk_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mojohelpdesk_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mojohelpdesk_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
