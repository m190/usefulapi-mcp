# SendFox MCP by usefulapi

Use your [SendFox](https://sendfox.com) account from Claude, Cursor, or any MCP client. Read contacts, lists, campaigns and stats, and add contacts, attach tags, and draft and test campaigns. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sendfox.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sendfox.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sendfox https://sendfox.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sendfox&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsendfox.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sendfox": {
      "url": "https://sendfox.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your SendFox credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sendfox/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **SendFox personal access token** (SendFox → Settings → Connections → API tokens). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sendfox_get_me` | read | Get my account |
| `sendfox_list_contacts` | read | List contacts |
| `sendfox_get_contact` | read | Get a contact |
| `sendfox_get_contact_activity` | read | Get contact activity |
| `sendfox_list_unsubscribed_contacts` | read | List unsubscribed contacts |
| `sendfox_list_contact_tags` | read | List contact tags |
| `sendfox_get_contact_tags` | read | Get a contact's tags |
| `sendfox_list_lists` | read | List contact lists |
| `sendfox_get_list` | read | Get a contact list |
| `sendfox_list_list_contacts` | read | List contacts in a list |
| `sendfox_list_list_unsubscribes` | read | List who stopped a list |
| `sendfox_list_campaigns` | read | List campaigns |
| `sendfox_get_campaign` | read | Get a campaign |
| `sendfox_get_campaign_stats` | read | Get campaign statistics |
| `sendfox_get_campaigns_stats` | read | Compare campaign statistics |
| `sendfox_list_campaign_engagement` | read | List campaign engagement |
| `sendfox_list_campaign_templates` | read | List campaign templates |
| `sendfox_list_automations` | read | List automations |
| `sendfox_get_automation` | read | Get an automation |
| `sendfox_list_forms` | read | List forms |
| `sendfox_list_contact_fields` | read | List custom contact fields |
| `sendfox_list_domains` | read | List sender domains |
| `sendfox_list_transactional_emails` | read | List transactional emails |
| `sendfox_get_transactional_email` | read | Get a transactional email |
| `sendfox_create_contact` | **write** | Create or update a contact |
| `sendfox_add_contact_to_list` | **write** | Add a contact to a list |
| `sendfox_remove_contact_from_list` | **write** | Remove a contact from a list |
| `sendfox_attach_tag_to_contact` | **write** | Tag a contact |
| `sendfox_remove_tag_from_contact` | **write** | Remove a tag from a contact |
| `sendfox_unsubscribe_contact_from_list` | **write** | Unsubscribe a contact from one list |
| `sendfox_unsubscribe_contact` | **write** | Unsubscribe a contact from all email |
| `sendfox_create_list` | **write** | Create a contact list |
| `sendfox_create_campaign_draft` | **write** | Create a campaign draft |
| `sendfox_send_campaign_test` | **write** | Send a campaign test |
| `sendfox_usage_status` | meta | Usage status (free-tier meter) |
| `sendfox_request_feature` | meta | Request a missing feature |
| `sendfox_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sendfox_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sendfox/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sendfox_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sendfox_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sendfox_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
