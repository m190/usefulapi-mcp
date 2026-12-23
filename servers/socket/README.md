# Socket MCP by usefulapi

Use your [Socket](https://socket.dev) account from Claude, Cursor, or any MCP client. Read repositories, scans and alerts of your organization, and npm package scores and issues, and set the triage state of one alert or the settings of one repository. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://socket.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://socket.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http socket https://socket.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=socket&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsocket.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "socket": {
      "url": "https://socket.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Socket credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/socket/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **organization API token**, from your Socket organization settings (API tokens), and the **organization slug** of the organization that owns that token. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `socket_list_organizations` | read | List organizations |
| `socket_get_quota` | read | Get API quota |
| `socket_get_security_policy` | read | Get security policy |
| `socket_list_repositories` | read | List repositories |
| `socket_get_repository` | read | Get repository |
| `socket_update_repository` | **write** | Update repository settings |
| `socket_list_full_scans` | read | List full scans |
| `socket_get_full_scan_metadata` | read | Get full scan metadata |
| `socket_list_diff_scans` | read | List diff scans |
| `socket_get_diff_scan` | read | Get diff scan |
| `socket_list_alerts` | read | List alerts |
| `socket_get_alert` | read | Get alert |
| `socket_list_alert_triage` | read | List alert triage |
| `socket_set_alert_triage` | **write** | Set alert triage |
| `socket_list_alert_policies` | read | List alert policies |
| `socket_get_npm_package_score` | read | Get npm package score |
| `socket_get_npm_package_issues` | read | Get npm package issues |
| `socket_search_package_in_repos` | read | Find package in repositories |
| `socket_usage_status` | meta | Usage status (free-tier meter) |
| `socket_request_feature` | meta | Request a missing feature |
| `socket_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `socket_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/socket/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `socket_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `socket_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `socket_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
