# TapGoods MCP by usefulapi

Use your [TapGoods](https://www.tapgoods.com) account from Claude, Cursor, or any MCP client. Read rentals, products, stock and locations in a TapGoods PRO business, and find locations with enough stock for given dates. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://tapgoods.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://tapgoods.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http tapgoods https://tapgoods.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=tapgoods&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftapgoods.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "tapgoods": {
      "url": "https://tapgoods.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your TapGoods credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/tapgoods/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **TapGoods PRO API key**. Generate it in TapGoods PRO under **Admin → WordPress Plugin**. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `tapgoods_list_rentals` | read | List rentals |
| `tapgoods_get_rental` | read | Get a rental |
| `tapgoods_list_products` | read | List products |
| `tapgoods_list_inventory` | read | List inventory |
| `tapgoods_get_location` | read | Get a location |
| `tapgoods_list_pick_list_statuses` | read | List pick list statuses |
| `tapgoods_find_locations_with_availability` | read | Find locations with available inventory |
| `tapgoods_usage_status` | meta | Usage status (free-tier meter) |
| `tapgoods_request_feature` | meta | Request a missing feature |
| `tapgoods_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `tapgoods_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/tapgoods/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `tapgoods_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `tapgoods_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `tapgoods_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
