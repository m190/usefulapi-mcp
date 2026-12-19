# Missive MCP by usefulapi

Manage [Missive](https://missiveapp.com) collaborative email and chat from Claude, Cursor, or any MCP
client — read conversations, messages, comments, drafts and contacts, and create drafts, send email,
and update conversations. Hosted, no local install: connect with your Missive API token.

**Live endpoint:** `https://missive.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://missive.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http missive https://missive.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=missive&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmissive.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "missive": {
      "url": "https://missive.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Missive credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/missive/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your **Missive API token** (Missive → Preferences → API → Create a new
token; requires a Productive plan). It's validated, stored per-user, and scoped to you — no keys in
config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `missive_list_conversations` | read | List conversations |
| `missive_get_conversation` | read | Get conversation |
| `missive_list_conversation_messages` | read | List conversation messages |
| `missive_get_message` | read | Get message |
| `missive_list_conversation_comments` | read | List conversation comments |
| `missive_list_conversation_drafts` | read | List conversation drafts |
| `missive_list_conversation_posts` | read | List conversation posts |
| `missive_list_contacts` | read | List contacts |
| `missive_get_contact` | read | Get contact |
| `missive_list_contact_books` | read | List contact books |
| `missive_list_contact_groups` | read | List contact groups |
| `missive_list_teams` | read | List teams |
| `missive_list_users` | read | List users |
| `missive_list_shared_labels` | read | List shared labels |
| `missive_list_organizations` | read | List organizations |
| `missive_list_responses` | read | List responses |
| `missive_create_draft` | **write** | Create draft |
| `missive_update_conversation` | **write** | Update conversation |
| `missive_create_contact` | **write** | Create contact |
| `missive_usage_status` | meta | Usage status (free-tier meter) |
| `missive_request_feature` | meta | Request a missing feature |
| `missive_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `missive_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/missive/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `missive_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `missive_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `missive_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
