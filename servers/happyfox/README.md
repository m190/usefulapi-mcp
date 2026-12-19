# HappyFox MCP by usefulapi

Use [HappyFox](https://www.happyfox.com) from Claude, Cursor, or any MCP client — triage tickets, contacts and KB articles, run reports, and reply or add private notes.
Hosted, no local install: connect with your own HappyFox credentials.

**Live endpoint:** `https://happyfox.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/happyfox

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://happyfox.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http happyfox https://happyfox.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=happyfox&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhappyfox.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "happyfox": {
      "url": "https://happyfox.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your HappyFox credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/happyfox/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **HappyFox help-desk subdomain**, region, **API key** and **auth code** (Manage → Integrations → API → Create API key).
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `happyfox_list_tickets` | read | List or search tickets |
| `happyfox_get_ticket` | read | Get one ticket |
| `happyfox_list_contacts` | read | List or search contacts |
| `happyfox_get_contact` | read | Get one contact |
| `happyfox_list_contact_groups` | read | List contact groups |
| `happyfox_get_contact_group` | read | Get one contact group |
| `happyfox_list_categories` | read | List categories |
| `happyfox_list_staff` | read | List agents |
| `happyfox_list_statuses` | read | List statuses |
| `happyfox_list_priorities` | read | List priorities |
| `happyfox_list_ticket_custom_fields` | read | List ticket custom fields |
| `happyfox_list_contact_custom_fields` | read | List contact custom fields |
| `happyfox_list_reports` | read | List reports |
| `happyfox_get_report_summary` | read | Get a report summary |
| `happyfox_get_report_tabular_data` | read | Get a report's ticket rows |
| `happyfox_list_kb_articles` | read | Export knowledge-base articles |
| `happyfox_create_ticket` | **write** | Create a ticket |
| `happyfox_add_staff_reply` | **write** | Reply to a ticket as an agent |
| `happyfox_add_private_note` | **write** | Add a private note to a ticket |
| `happyfox_update_ticket_tags` | **write** | Add or remove ticket tags |
| `happyfox_update_ticket_custom_fields` | **write** | Edit a ticket's custom fields |
| `happyfox_create_contact` | **write** | Create a contact |
| `happyfox_update_contact` | **write** | Edit a contact |
| `happyfox_usage_status` | meta | Usage status (free-tier meter) |
| `happyfox_request_feature` | meta | Request a missing feature |
| `happyfox_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `happyfox_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/happyfox/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `happyfox_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `happyfox_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `happyfox_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by HappyFox.
