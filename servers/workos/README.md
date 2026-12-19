# WorkOS MCP by usefulapi

Use your [WorkOS](https://workos.com) account from Claude, Cursor, or any MCP client. Read SSO connections, directory users, memberships and invitations, and sync directories or revoke invitations. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://workos.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://workos.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http workos https://workos.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=workos&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fworkos.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "workos": {
      "url": "https://workos.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your WorkOS credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/workos/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **secret API key** (sk_test_… or sk_live_…, from the WorkOS Dashboard under API Keys).

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `workos_list_organizations` | read | List organizations |
| `workos_get_organization` | read | Get an organization |
| `workos_get_organization_by_external_id` | read | Get an organization by external id |
| `workos_list_organization_groups` | read | List organization groups |
| `workos_list_connections` | read | List SSO connections |
| `workos_get_connection` | read | Get an SSO connection |
| `workos_list_directories` | read | List directories |
| `workos_get_directory` | read | Get a directory |
| `workos_list_directory_users` | read | List directory users |
| `workos_get_directory_user` | read | Get a directory user |
| `workos_list_directory_groups` | read | List directory groups |
| `workos_list_users` | read | List users |
| `workos_get_user` | read | Get a user |
| `workos_list_organization_memberships` | read | List organization memberships |
| `workos_list_invitations` | read | List invitations |
| `workos_list_events` | read | List events |
| `workos_list_feature_flags` | read | List feature flags |
| `workos_list_roles` | read | List authorization roles |
| `workos_list_permissions` | read | List authorization permissions |
| `workos_sync_directory` | **write** | Sync a directory |
| `workos_revoke_invitation` | **write** | Revoke an invitation |
| `workos_usage_status` | meta | Usage status (free-tier meter) |
| `workos_request_feature` | meta | Request a missing feature |
| `workos_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `workos_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/workos/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `workos_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `workos_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `workos_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
