# respond.io MCP by usefulapi

Use your [respond.io](https://respond.io) account from Claude, Cursor, or any MCP client. Read contacts, messages, channels and workspace settings, and change contacts, tags, comments, assignees and lifecycle stages. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://respond-io.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://respond-io.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http respond-io https://respond-io.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=respond-io&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frespond-io.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "respond-io": {
      "url": "https://respond-io.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your respond.io credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/respond-io/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **respond.io Developer API access token** (Workspace Settings → Integrations → Developer API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `respondio_get_contact` | read | Get a contact |
| `respondio_list_contacts` | read | List contacts |
| `respondio_list_contact_channels` | read | List contact channels |
| `respondio_list_messages` | read | List messages |
| `respondio_get_message` | read | Get a message |
| `respondio_list_users` | read | List users |
| `respondio_get_user` | read | Get a user |
| `respondio_list_custom_fields` | read | List custom fields |
| `respondio_get_custom_field` | read | Get a custom field |
| `respondio_list_closing_notes` | read | List closing notes |
| `respondio_list_channels` | read | List channels |
| `respondio_list_message_templates` | read | List message templates |
| `respondio_create_contact` | **write** | Create a contact |
| `respondio_update_contact` | **write** | Update a contact |
| `respondio_create_or_update_contact` | **write** | Create or update a contact |
| `respondio_add_contact_tags` | **write** | Add contact tags |
| `respondio_delete_contact_tags` | **write** | Remove contact tags |
| `respondio_add_comment` | **write** | Add an internal comment |
| `respondio_assign_conversation` | **write** | Assign or unassign a conversation |
| `respondio_set_conversation_status` | **write** | Open or close a conversation |
| `respondio_update_lifecycle` | **write** | Update lifecycle stage |
| `respondio_create_custom_field` | **write** | Create a custom field |
| `respondio_usage_status` | meta | Usage status (free-tier meter) |
| `respondio_request_feature` | meta | Request a missing feature |
| `respondio_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `respondio_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/respond-io/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `respondio_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `respondio_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `respondio_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
