# Balíkobot MCP by usefulapi

Use your [Balíkobot](https://balikobot.cz) account from Claude, Cursor, or any MCP client. Tracks parcels, lists carriers and pickup points, and creates, labels and submits shipments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://balikobot.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://balikobot.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http balikobot https://balikobot.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=balikobot&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbalikobot.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "balikobot": {
      "url": "https://balikobot.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Balíkobot credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/balikobot/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Balíkobot API login** and the **Balíkobot API key** (test or production) from the Balíkobot client zone (API access). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `balikobot_whoami` | read | Check login and account |
| `balikobot_list_carriers` | read | List carriers |
| `balikobot_list_services` | read | List services of a carrier |
| `balikobot_get_activated_services` | read | Get activated services of a carrier |
| `balikobot_list_pickup_points` | read | List pickup points |
| `balikobot_list_unsent_packages` | read | List packages not yet sent |
| `balikobot_get_package` | read | Get a package |
| `balikobot_get_pickup_order` | read | Get a pickup order |
| `balikobot_track_packages` | read | Track packages |
| `balikobot_create_shipment` | **write** | Create a shipment |
| `balikobot_get_labels` | **write** | Make labels |
| `balikobot_order_package` | **write** | Submit a package to the carrier |
| `balikobot_usage_status` | meta | Usage status (free-tier meter) |
| `balikobot_request_feature` | meta | Request a missing feature |
| `balikobot_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `balikobot_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/balikobot/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `balikobot_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `balikobot_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `balikobot_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
