# Formbricks MCP by usefulapi

Read survey responses and manage contacts, webhooks, teams and organisation users. Hosted, no local install.

**Live endpoint:** `https://formbricks.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://formbricks.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http formbricks https://formbricks.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=formbricks&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fformbricks.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "formbricks": {
      "url": "https://formbricks.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Formbricks credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/formbricks/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your **Formbricks credentials**. They are validated,
stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `formbricks_health` | read | Check API health |
| `formbricks_whoami` | read | Identify the configured key |
| `formbricks_list_responses` | read | List survey responses |
| `formbricks_get_response` | read | Get one response |
| `formbricks_list_webhooks` | read | List webhooks |
| `formbricks_get_webhook` | read | Get one webhook |
| `formbricks_list_contact_attribute_keys` | read | List contact attribute keys |
| `formbricks_get_contact_attribute_key` | read | Get one contact attribute key |
| `formbricks_get_survey_contact_link` | read | Get a personal survey link for a contact |
| `formbricks_get_survey_segment_links` | read | Get personal survey links for a segment |
| `formbricks_list_teams` | read | List teams |
| `formbricks_list_organization_users` | read | List organisation users |
| `formbricks_list_roles` | read | List roles |
| `formbricks_create_webhook` | **write** | Create a webhook |
| `formbricks_delete_webhook` | **write** | Delete a webhook |
| `formbricks_create_contact` | **write** | Create a contact |
| `formbricks_delete_response` | **write** | Delete a response |
| `formbricks_usage_status` | meta | Usage status (free-tier meter) |
| `formbricks_request_feature` | meta | Request a missing feature |
| `formbricks_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `formbricks_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/formbricks/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `formbricks_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `formbricks_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `formbricks_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT
