# Kinde MCP by usefulapi

Users, organizations, roles, permissions, applications and feature flags. Hosted, no local install.

**Live endpoint:** `https://kinde.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://kinde.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http kinde https://kinde.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=kinde&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fkinde.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "kinde": {
      "url": "https://kinde.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Kinde credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/kinde/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your **Kinde credentials**. They are validated,
stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `kinde_get_business` | read | Get the business |
| `kinde_list_users` | read | List users |
| `kinde_get_user` | read | Get one user |
| `kinde_list_organizations` | read | List organizations |
| `kinde_get_organization` | read | Get one organization |
| `kinde_list_organization_users` | read | List an organization's users |
| `kinde_get_user_roles_in_organization` | read | Get a user's roles in an organization |
| `kinde_get_user_permissions_in_organization` | read | Get a user's permissions in an organization |
| `kinde_list_roles` | read | List roles |
| `kinde_list_role_permissions` | read | List a role's permissions |
| `kinde_list_permissions` | read | List permissions |
| `kinde_list_applications` | read | List applications |
| `kinde_get_application` | read | Get one application |
| `kinde_list_apis` | read | List APIs |
| `kinde_list_environment_feature_flags` | read | List environment feature flags |
| `kinde_list_organization_feature_flags` | read | List an organization's feature flags |
| `kinde_list_subscribers` | read | List subscribers |
| `kinde_create_organization` | **write** | Create an organization |
| `kinde_add_users_to_organization` | **write** | Add users to an organization |
| `kinde_grant_user_role_in_organization` | **write** | Grant a user a role in an organization |
| `kinde_grant_user_permission_in_organization` | **write** | Grant a user a permission in an organization |
| `kinde_create_role` | **write** | Create a role |
| `kinde_create_permission` | **write** | Create a permission |
| `kinde_usage_status` | meta | Usage status (free-tier meter) |
| `kinde_request_feature` | meta | Request a missing feature |
| `kinde_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `kinde_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/kinde/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `kinde_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `kinde_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `kinde_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT
