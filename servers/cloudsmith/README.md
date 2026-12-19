# Cloudsmith MCP by usefulapi

Use your [Cloudsmith](https://cloudsmith.com) account from Claude, Cursor, or any MCP client. Read packages, repositories, dependencies, usage metrics and policy violations. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://cloudsmith.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://cloudsmith.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http cloudsmith https://cloudsmith.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=cloudsmith&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcloudsmith.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "cloudsmith": {
      "url": "https://cloudsmith.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Cloudsmith credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/cloudsmith/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Cloudsmith API key** (Cloudsmith → your profile menu → API key; entitlement tokens do not work). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `cloudsmith_get_user` | read | Get current user |
| `cloudsmith_get_rate_limits` | read | Get API rate limits |
| `cloudsmith_list_organizations` | read | List organisations |
| `cloudsmith_get_organization` | read | Get organisation |
| `cloudsmith_list_namespaces` | read | List namespaces |
| `cloudsmith_list_repositories` | read | List repositories |
| `cloudsmith_list_namespace_repositories` | read | List repositories in a namespace |
| `cloudsmith_get_repository` | read | Get repository |
| `cloudsmith_list_packages` | read | List packages |
| `cloudsmith_get_package` | read | Get package |
| `cloudsmith_get_package_status` | read | Get package sync status |
| `cloudsmith_get_package_dependencies` | read | List package dependencies |
| `cloudsmith_get_package_usage_metrics` | read | Get package usage metrics |
| `cloudsmith_list_entitlements` | read | List entitlement tokens |
| `cloudsmith_list_license_policy_violations` | read | List licence policy violations |
| `cloudsmith_list_vulnerability_policy_violations` | read | List vulnerability policy violations |
| `cloudsmith_usage_status` | meta | Usage status (free-tier meter) |
| `cloudsmith_request_feature` | meta | Request a missing feature |
| `cloudsmith_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `cloudsmith_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/cloudsmith/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `cloudsmith_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `cloudsmith_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `cloudsmith_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
