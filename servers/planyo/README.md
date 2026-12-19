# Planyo MCP by usefulapi

Use your [Planyo](https://www.planyo.com) account from Claude, Cursor, or any MCP client. Check availability and prices, read reservations and resource usage, and make reservations for one site. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://planyo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://planyo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http planyo https://planyo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=planyo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fplanyo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "planyo": {
      "url": "https://planyo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Planyo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/planyo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Planyo API key** (Settings → API - Planyo Web Services in Planyo) and, only if your key uses one, the **hash key**. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `planyo_list_resources` | read | List resources |
| `planyo_resource_search` | read | Search available resources |
| `planyo_can_make_reservation` | read | Check one booking |
| `planyo_get_resource_usage` | read | Get resource usage |
| `planyo_list_reservations` | read | List reservations |
| `planyo_get_reservation` | read | Get a reservation |
| `planyo_make_reservation` | **write** | Make a reservation |
| `planyo_usage_status` | meta | Usage status (free-tier meter) |
| `planyo_request_feature` | meta | Request a missing feature |
| `planyo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `planyo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/planyo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `planyo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `planyo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `planyo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
