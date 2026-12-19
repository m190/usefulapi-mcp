# Clerk MCP by usefulapi

Use your [Clerk](https://clerk.com) account from Claude, Cursor, or any MCP client. It reads users, organizations, sessions and invitations, and it can ban or unban a user or revoke one session. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://clerk.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://clerk.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http clerk https://clerk.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=clerk&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fclerk.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "clerk": {
      "url": "https://clerk.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Clerk credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/clerk/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Clerk secret key** (Clerk Dashboard → API Keys → Secret keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `clerk_get_instance` | read | Get the Clerk instance |
| `clerk_list_users` | read | List users |
| `clerk_count_users` | read | Count users |
| `clerk_get_user` | read | Get a user |
| `clerk_list_user_memberships` | read | List a user's organization memberships |
| `clerk_list_organizations` | read | List organizations |
| `clerk_get_organization` | read | Get an organization |
| `clerk_list_organization_invitations` | read | List an organization's invitations |
| `clerk_list_invitations` | read | List invitations |
| `clerk_list_sessions` | read | List sessions |
| `clerk_get_session` | read | Get a session |
| `clerk_list_domains` | read | List domains |
| `clerk_list_allowlist` | read | List the allowlist |
| `clerk_list_blocklist` | read | List the blocklist |
| `clerk_list_jwt_templates` | read | List JWT templates |
| `clerk_ban_user` | **write** | Ban a user |
| `clerk_unban_user` | **write** | Unban a user |
| `clerk_revoke_session` | **write** | Revoke a session |
| `clerk_usage_status` | meta | Usage status (free-tier meter) |
| `clerk_request_feature` | meta | Request a missing feature |
| `clerk_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `clerk_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/clerk/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `clerk_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `clerk_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `clerk_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
