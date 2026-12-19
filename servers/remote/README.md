# Remote MCP by usefulapi

Use your [Remote](https://remote.com) account from Claude, Cursor, or any MCP client. It reads employments, time off, timesheets, leave balances, supported countries and public holidays by country and year. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://remote.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://remote.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http remote https://remote.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=remote&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fremote.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "remote": {
      "url": "https://remote.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Remote credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/remote/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Remote Customer API token**. A company admin or owner creates it in Remote under Company Settings → Integrations & APIs → Remote API. Tokens starting with `ra_test_` use the sandbox; `ra_live_` tokens use production. The token needs the read scopes of the tools you use, such as `employment:read` and `timeoff:read`. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `remote_get_identity` | read | Get token identity |
| `remote_list_companies` | read | List companies |
| `remote_list_employments` | read | List employments |
| `remote_get_employment` | read | Get an employment |
| `remote_list_time_off` | read | List time off |
| `remote_list_timesheets` | read | List timesheets |
| `remote_get_leave_balances` | read | Get leave balances |
| `remote_list_countries` | read | List countries |
| `remote_get_country_holidays` | read | Get country holidays |
| `remote_usage_status` | meta | Usage status (free-tier meter) |
| `remote_request_feature` | meta | Request a missing feature |
| `remote_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `remote_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/remote/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `remote_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `remote_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `remote_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
