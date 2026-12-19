# Freshservice MCP by usefulapi

Use your [Freshservice](https://www.freshservice.com) account from Claude, Cursor, or any MCP client. Read tickets, assets, changes and knowledge base articles, and create or update tickets and add notes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://freshservice.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://freshservice.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http freshservice https://freshservice.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=freshservice&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffreshservice.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "freshservice": {
      "url": "https://freshservice.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Freshservice credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/freshservice/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Freshservice domain** (the part before .freshservice.com, for example `acme`) and your **Freshservice API key** (Profile settings). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `freshservice_list_tickets` | read | List tickets |
| `freshservice_filter_tickets` | read | Filter tickets |
| `freshservice_get_ticket` | read | Get ticket |
| `freshservice_list_ticket_conversations` | read | List ticket conversations |
| `freshservice_list_ticket_fields` | read | List ticket fields |
| `freshservice_create_ticket` | **write** | Create ticket |
| `freshservice_update_ticket` | **write** | Update ticket |
| `freshservice_add_ticket_note` | **write** | Add ticket note |
| `freshservice_list_requesters` | read | List requesters |
| `freshservice_get_requester` | read | Get requester |
| `freshservice_list_agents` | read | List agents |
| `freshservice_get_agent` | read | Get agent |
| `freshservice_list_groups` | read | List groups |
| `freshservice_list_departments` | read | List departments |
| `freshservice_list_assets` | read | List assets |
| `freshservice_get_asset` | read | Get asset |
| `freshservice_list_changes` | read | List changes |
| `freshservice_get_change` | read | Get change |
| `freshservice_list_problems` | read | List problems |
| `freshservice_get_problem` | read | Get problem |
| `freshservice_list_solution_categories` | read | List solution categories |
| `freshservice_list_solution_folders` | read | List solution folders |
| `freshservice_list_solution_articles` | read | List solution articles |
| `freshservice_get_solution_article` | read | Get solution article |
| `freshservice_search_solution_articles` | read | Search solution articles |
| `freshservice_list_announcements` | read | List announcements |
| `freshservice_usage_status` | meta | Usage status (free-tier meter) |
| `freshservice_request_feature` | meta | Request a missing feature |
| `freshservice_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `freshservice_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/freshservice/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `freshservice_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `freshservice_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `freshservice_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
