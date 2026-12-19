# GetAccept MCP by usefulapi

Use your [GetAccept](https://www.getaccept.com) account from Claude, Cursor, or any MCP client. Read documents, recipients, templates and contacts, and create draft documents and comments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://getaccept.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://getaccept.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http getaccept https://getaccept.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=getaccept&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fgetaccept.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "getaccept": {
      "url": "https://getaccept.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your GetAccept credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/getaccept/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **GetAccept e-mail** and **password**, and an optional **entity id** if your user belongs to several accounts. The server validates them, uses the password once to get an access token, and stores the token per user, not the password. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `getaccept_whoami` | read | Check the connection |
| `getaccept_get_current_user` | read | Get the signed-in user |
| `getaccept_get_my_statistics` | read | Get my statistics |
| `getaccept_list_documents` | read | List documents |
| `getaccept_get_document` | read | Get a document |
| `getaccept_get_document_status` | read | Get document status |
| `getaccept_list_document_recipients` | read | List document recipients |
| `getaccept_list_document_events` | read | List document events |
| `getaccept_get_document_log` | read | Get document log |
| `getaccept_list_document_comments` | read | List document comments |
| `getaccept_list_latest_comments` | read | List latest comments |
| `getaccept_get_document_reminder_data` | read | Get manual SMS reminder data |
| `getaccept_get_document_field_values` | read | Get document field values |
| `getaccept_list_templates` | read | List templates |
| `getaccept_get_template` | read | Get a template |
| `getaccept_list_template_roles` | read | List template roles |
| `getaccept_list_template_fields` | read | List template fields |
| `getaccept_list_contacts` | read | List contacts |
| `getaccept_list_users` | read | List users |
| `getaccept_list_teams` | read | List teams |
| `getaccept_list_folders` | read | List folders |
| `getaccept_list_products` | read | List products |
| `getaccept_list_document_types` | read | List document types |
| `getaccept_list_tags` | read | List tags |
| `getaccept_create_contact` | **write** | Create a contact |
| `getaccept_create_document_from_template` | **write** | Create a draft document from a template |
| `getaccept_add_document_comment` | **write** | Add a document comment |
| `getaccept_usage_status` | meta | Usage status (free-tier meter) |
| `getaccept_request_feature` | meta | Request a missing feature |
| `getaccept_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `getaccept_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/getaccept/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `getaccept_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `getaccept_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `getaccept_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
