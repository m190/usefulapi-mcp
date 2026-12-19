# StatusCast MCP by usefulapi

Use your [StatusCast](https://www.statuscast.com) account from Claude, Cursor, or any MCP client. Read page status, components, uptime, incidents and content templates. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://statuscast.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://statuscast.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http statuscast https://statuscast.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=statuscast&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fstatuscast.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "statuscast": {
      "url": "https://statuscast.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your StatusCast credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/statuscast/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **StatusCast domain** and a **StatusCast API token** (StatusCast → Settings → Integrations → Generate New Token). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `statuscast_get_page_status` | read | Get page status |
| `statuscast_get_page` | read | Get page details |
| `statuscast_list_components` | read | List components |
| `statuscast_search_components` | read | Search components |
| `statuscast_get_component` | read | Get component |
| `statuscast_get_component_uptime` | read | Get component uptime |
| `statuscast_search_incidents` | read | Search incidents |
| `statuscast_get_incident` | read | Get incident |
| `statuscast_list_group_incidents` | read | List group incidents |
| `statuscast_list_content_templates` | read | List content templates |
| `statuscast_usage_status` | meta | Usage status (free-tier meter) |
| `statuscast_request_feature` | meta | Request a missing feature |
| `statuscast_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `statuscast_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/statuscast/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `statuscast_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `statuscast_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `statuscast_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
