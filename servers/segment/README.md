# Segment MCP by usefulapi

Use your [Segment](https://segment.com) account from Claude, Cursor, or any MCP client. It reads the sources, destinations, tracking plans and warehouses of your workspace and how they connect. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://segment.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://segment.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http segment https://segment.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=segment&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsegment.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "segment": {
      "url": "https://segment.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Segment credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/segment/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Workspace region** (US or EU) and a **Public API token** (Settings → Workspace settings → Access Management → Tokens → Create Token → Public API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `segment_get_workspace` | read | Get the workspace |
| `segment_list_sources` | read | List sources |
| `segment_get_source` | read | Get a source |
| `segment_list_source_destinations` | read | List destinations connected to a source |
| `segment_list_destinations` | read | List destinations |
| `segment_get_destination` | read | Get a destination |
| `segment_list_tracking_plans` | read | List tracking plans |
| `segment_get_tracking_plan` | read | Get a tracking plan |
| `segment_list_warehouses` | read | List warehouses |
| `segment_get_warehouse` | read | Get a warehouse |
| `segment_list_warehouse_sources` | read | List sources synced to a warehouse |
| `segment_usage_status` | meta | Usage status (free-tier meter) |
| `segment_request_feature` | meta | Request a missing feature |
| `segment_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `segment_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/segment/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `segment_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `segment_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `segment_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
