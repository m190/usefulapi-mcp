# Laravel Forge MCP by usefulapi

Manage your Laravel Forge servers, sites, and deployments from Claude, Cursor, or any MCP client. Hosted, no local install — connect with your Laravel Forge API token.

**Live endpoint:** `https://laravel-forge.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/laravel-forge

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://laravel-forge.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http laravel-forge https://laravel-forge.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=laravel-forge&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Flaravel-forge.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "laravel-forge": {
      "url": "https://laravel-forge.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Laravel Forge credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/laravel-forge/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your Laravel Forge API token. It's validated, stored per-user, and scoped to you.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `forge_list_organizations` | read | List organizations |
| `forge_get_current_user` | read | Get current user |
| `forge_list_servers` | read | List servers |
| `forge_get_server` | read | Get server |
| `forge_list_server_events` | read | List server events |
| `forge_list_sites` | read | List sites |
| `forge_get_site` | read | Get site |
| `forge_list_deployments` | read | List deployments |
| `forge_get_deployment` | read | Get deployment |
| `forge_get_deployment_log` | read | Get deployment log |
| `forge_get_deployment_status` | read | Get deployment status |
| `forge_list_databases` | read | List databases |
| `forge_list_scheduled_jobs` | read | List scheduled jobs |
| `forge_list_monitors` | read | List monitors |
| `forge_get_site_env` | read | Get site environment (.env) |
| `forge_list_firewall_rules` | read | List firewall rules |
| `forge_list_domains` | read | List site domains |
| `forge_list_domain_certificates` | read | List domain certificates |
| `forge_deploy_site` | **write** | Deploy site |
| `forge_run_site_command` | **write** | Run site command |
| `forge_create_firewall_rule` | **write** | Create firewall rule |
| `forge_delete_firewall_rule` | **write** | Delete firewall rule |
| `forge_create_site` | **write** | Create site |
| `forge_request_letsencrypt_certificate` | **write** | Request Let's Encrypt certificate |
| `forge_run_certificate_action` | **write** | Enable or disable certificate |
| `laravel_forge_usage_status` | meta | Usage status (free-tier meter) |
| `laravel_forge_request_feature` | meta | Request a missing feature |
| `laravel_forge_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `laravel_forge_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/laravel-forge/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `laravel_forge_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `laravel_forge_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `laravel_forge_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
