# Concord MCP by usefulapi

Use your [Concord](https://concord.app) account from Claude, Cursor, or any MCP client. Read agreements, versions, folders, members and approvals, and update agreement metadata or move an agreement to another folder. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://concord.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://concord.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http concord https://concord.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=concord&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fconcord.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "concord": {
      "url": "https://concord.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Concord credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/concord/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Concord API key** (Automations → Integrations → Concord API in your Concord account). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `concord_get_current_user` | read | Get current user |
| `concord_list_organizations` | read | List organizations |
| `concord_get_organization` | read | Get organization |
| `concord_get_subscription` | read | Get subscription |
| `concord_list_agreements` | read | List agreements |
| `concord_count_agreements` | read | Count agreements |
| `concord_get_agreement` | read | Get agreement |
| `concord_get_agreement_metadata` | read | Get agreement metadata |
| `concord_get_agreement_summary` | read | Get agreement summary |
| `concord_list_agreement_versions` | read | List agreement versions |
| `concord_get_agreement_version_diff` | read | Get version diff |
| `concord_get_last_version` | read | Get latest version |
| `concord_list_last_version_fields` | read | List latest version fields |
| `concord_list_agreement_members` | read | List agreement members |
| `concord_get_agreement_signature` | read | Get signature settings |
| `concord_get_agreement_approval` | read | Get agreement approval |
| `concord_list_agreement_comments` | read | List agreement comments |
| `concord_list_agreement_attachments` | read | List agreement attachments |
| `concord_list_agreement_activities` | read | List agreement activities |
| `concord_list_folders` | read | List folders |
| `concord_list_folder_agreements` | read | List agreements in folder |
| `concord_list_members` | read | List organization members |
| `concord_list_user_groups` | read | List user groups |
| `concord_list_tags` | read | List tags |
| `concord_list_clauses` | read | List clauses |
| `concord_list_reports` | read | List reports |
| `concord_list_organization_events` | read | List organization events |
| `concord_list_automated_templates` | read | List automated templates |
| `concord_update_agreement_metadata` | **write** | Update agreement metadata |
| `concord_move_agreement_to_folder` | **write** | Move agreement to folder |
| `concord_usage_status` | meta | Usage status (free-tier meter) |
| `concord_request_feature` | meta | Request a missing feature |
| `concord_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `concord_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/concord/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `concord_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `concord_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `concord_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
