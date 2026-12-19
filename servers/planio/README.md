# Planio MCP by usefulapi

Use your [Planio](https://plan.io) account from Claude, Cursor, or any MCP client. Read and update issues, log time, read projects and run open-issue health reports. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://planio.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://planio.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http planio https://planio.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=planio&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fplanio.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "planio": {
      "url": "https://planio.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Planio credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/planio/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Planio account subdomain** and **account domain** (.plan.io or .planio.com), and your personal **API token** (My account → API access key; REST API access must be enabled under Administration → Settings → Authentication). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `planio_list_projects` | read | List projects |
| `planio_list_issues` | read | List issues |
| `planio_get_issue` | read | Get issue details |
| `planio_create_issue` | **write** | Create an issue |
| `planio_update_issue` | **write** | Update an issue |
| `planio_list_time_entries` | read | List time entries |
| `planio_add_time_entry` | **write** | Log time |
| `planio_project_health_report` | read | Open issue health report |
| `planio_usage_status` | meta | Usage status (free-tier meter) |
| `planio_request_feature` | meta | Request a missing feature |
| `planio_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `planio_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/planio/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `planio_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `planio_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `planio_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
