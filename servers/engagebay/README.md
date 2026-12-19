# EngageBay MCP by usefulapi

Use your [EngageBay](https://www.engagebay.com) account from Claude, Cursor, or any MCP client. Read contacts, deals, tasks and tickets, create or update contacts, and add notes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://engagebay.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://engagebay.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http engagebay https://engagebay.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=engagebay&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fengagebay.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "engagebay": {
      "url": "https://engagebay.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your EngageBay credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/engagebay/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **EngageBay REST API Key** (Account Admin Settings → API → REST API Key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `engagebay_list_contacts` | read | List contacts |
| `engagebay_get_contact` | read | Get a contact |
| `engagebay_get_contact_by_email` | read | Get a contact by email |
| `engagebay_list_contact_tags` | read | List a contact's tags |
| `engagebay_list_contact_notes` | read | List a contact's notes |
| `engagebay_search` | read | Search contacts, companies or deals |
| `engagebay_list_companies` | read | List companies |
| `engagebay_get_company` | read | Get a company |
| `engagebay_list_deals` | read | List deals |
| `engagebay_get_deal` | read | Get a deal |
| `engagebay_list_tracks` | read | List deal tracks |
| `engagebay_list_tasks` | read | List tasks |
| `engagebay_get_task` | read | Get a task |
| `engagebay_list_events` | read | List calendar events |
| `engagebay_list_tickets` | read | List tickets |
| `engagebay_get_ticket` | read | Get a ticket |
| `engagebay_list_products` | read | List products |
| `engagebay_list_tags` | read | List tags |
| `engagebay_list_contact_lists` | read | List contact lists |
| `engagebay_list_owners` | read | List owners |
| `engagebay_list_custom_fields` | read | List custom fields |
| `engagebay_get_user_profile` | read | Get the API key owner's profile |
| `engagebay_create_contact` | **write** | Create a contact |
| `engagebay_update_contact` | **write** | Update contact properties |
| `engagebay_create_note` | **write** | Create a note |
| `engagebay_usage_status` | meta | Usage status (free-tier meter) |
| `engagebay_request_feature` | meta | Request a missing feature |
| `engagebay_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `engagebay_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/engagebay/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `engagebay_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `engagebay_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `engagebay_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
