# DispatchTrack MCP by usefulapi

Use your [DispatchTrack](https://www.dispatchtrack.com) account from Claude, Cursor, or any MCP client. Read routes, dispatches, contacts, vehicles and data exports, and create dispatch guides and routes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://dispatchtrack.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://dispatchtrack.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http dispatchtrack https://dispatchtrack.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=dispatchtrack&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdispatchtrack.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "dispatchtrack": {
      "url": "https://dispatchtrack.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your DispatchTrack credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/dispatchtrack/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **DispatchTrack subdomain** (the part before .dispatchtrack.com in your web address) and a **DispatchTrack API key** (Settings → Advanced Settings in DispatchTrack). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `dispatchtrack_list_contacts` | read | List contacts |
| `dispatchtrack_get_contact` | read | Get a contact |
| `dispatchtrack_list_routes` | read | List routes for a date |
| `dispatchtrack_get_route` | read | Get a route |
| `dispatchtrack_filter_dispatches` | read | Filter dispatches |
| `dispatchtrack_get_dispatch` | read | Get a dispatch |
| `dispatchtrack_list_reviews` | read | List reviews |
| `dispatchtrack_list_vehicles` | read | List vehicles |
| `dispatchtrack_get_vehicle` | read | Get a vehicle |
| `dispatchtrack_list_group_categories` | read | List group categories |
| `dispatchtrack_list_sub_statuses` | read | List sub-statuses |
| `dispatchtrack_list_data_exports` | read | List data exports |
| `dispatchtrack_get_data_export` | read | Get a data export |
| `dispatchtrack_create_route` | **write** | Create a route |
| `dispatchtrack_create_dispatch_guide` | **write** | Create a dispatch guide |
| `dispatchtrack_usage_status` | meta | Usage status (free-tier meter) |
| `dispatchtrack_request_feature` | meta | Request a missing feature |
| `dispatchtrack_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `dispatchtrack_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/dispatchtrack/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `dispatchtrack_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `dispatchtrack_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `dispatchtrack_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
