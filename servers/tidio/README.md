# Tidio MCP by usefulapi

Use your [Tidio](https://www.tidio.com) account from Claude, Cursor, or any MCP client. Read contacts, chats, tickets and analytics, reply to tickets, and edit Lyro's knowledge and Help Center articles. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://tidio.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://tidio.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http tidio https://tidio.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=tidio&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftidio.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "tidio": {
      "url": "https://tidio.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Tidio credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/tidio/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **Tidio Client ID** (`ci_...`) and **Tidio Client Secret** (`cs_...`), from Tidio → Settings → Developer → OpenAPI (project owner or admin only). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `tidio_get_project` | read | Get the project |
| `tidio_list_operators` | read | List operators |
| `tidio_list_departments` | read | List departments |
| `tidio_list_contacts` | read | List contacts |
| `tidio_get_contact` | read | Get a contact |
| `tidio_get_contact_messages` | read | Get a contact's chat messages |
| `tidio_get_contact_viewed_pages` | read | Get pages a contact viewed |
| `tidio_list_contact_properties` | read | List contact properties |
| `tidio_create_contact` | **write** | Create a contact |
| `tidio_update_contact` | **write** | Update a contact |
| `tidio_delete_contact` | **write** | Delete a contact |
| `tidio_list_tickets` | read | List tickets |
| `tidio_get_ticket` | read | Get a ticket |
| `tidio_list_ticket_tags` | read | List ticket tags |
| `tidio_list_ticket_custom_fields` | read | List ticket custom fields |
| `tidio_create_ticket` | **write** | Create a ticket |
| `tidio_update_ticket` | **write** | Update a ticket |
| `tidio_reply_to_ticket` | **write** | Reply to a ticket |
| `tidio_delete_ticket` | **write** | Delete a ticket |
| `tidio_list_lyro_data_sources` | read | List Lyro knowledge |
| `tidio_create_lyro_qa` | **write** | Add an answer to Lyro |
| `tidio_update_lyro_qa` | **write** | Update a Lyro answer |
| `tidio_add_lyro_website` | **write** | Add a website to Lyro |
| `tidio_list_lyro_guidances` | read | List Lyro guidances |
| `tidio_list_lyro_audiences` | read | List Lyro audiences |
| `tidio_create_lyro_guidance` | **write** | Create a Lyro guidance |
| `tidio_update_lyro_guidance` | **write** | Update a Lyro guidance |
| `tidio_delete_lyro_guidance` | **write** | Delete a Lyro guidance |
| `tidio_get_lyro_handoff` | read | Get Lyro handoff settings |
| `tidio_get_lyro_tone` | read | Get Lyro's tone of voice |
| `tidio_set_lyro_tone` | **write** | Set Lyro's tone of voice |
| `tidio_list_help_center_sites` | read | List Help Center sites |
| `tidio_list_help_center_categories` | read | List Help Center categories |
| `tidio_list_help_center_articles` | read | List Help Center articles |
| `tidio_get_help_center_article` | read | Get a Help Center article |
| `tidio_create_help_center_article` | **write** | Create a Help Center article |
| `tidio_update_help_center_article` | **write** | Update a Help Center article |
| `tidio_delete_help_center_article` | **write** | Delete a Help Center article |
| `tidio_query_analytics` | read | Query Tidio analytics |
| `tidio_agent_report` | read | Support agent report |
| `tidio_usage_status` | meta | Usage status (free-tier meter) |
| `tidio_request_feature` | meta | Request a missing feature |
| `tidio_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `tidio_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/tidio/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `tidio_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `tidio_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `tidio_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
