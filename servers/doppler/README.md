# Doppler MCP by usefulapi

Use your [Doppler](https://www.doppler.com) account from Claude, Cursor, or any MCP client. Read-only access to projects, configs, secret names, logs, members and integrations; secret values are never returned. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://doppler.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://doppler.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http doppler https://doppler.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=doppler&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdoppler.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "doppler": {
      "url": "https://doppler.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Doppler credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/doppler/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Doppler token** (a personal or service-account token that can read your workplace, from the Doppler dashboard). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `doppler_get_me` | read | Get the current user |
| `doppler_get_workplace` | read | Get the workplace |
| `doppler_list_workplace_users` | read | List workplace users |
| `doppler_list_groups` | read | List groups |
| `doppler_list_service_accounts` | read | List service accounts |
| `doppler_list_change_requests` | read | List change requests |
| `doppler_list_activity_logs` | read | List activity logs |
| `doppler_list_projects` | read | List projects |
| `doppler_get_project` | read | Get a project |
| `doppler_list_project_members` | read | List project members |
| `doppler_list_environments` | read | List environments |
| `doppler_list_configs` | read | List configs |
| `doppler_get_config` | read | Get a config |
| `doppler_list_secret_names` | read | List secret names |
| `doppler_list_config_logs` | read | List config logs |
| `doppler_list_integrations` | read | List integrations |
| `doppler_usage_status` | meta | Usage status (free-tier meter) |
| `doppler_request_feature` | meta | Request a missing feature |
| `doppler_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `doppler_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/doppler/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `doppler_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `doppler_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `doppler_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
