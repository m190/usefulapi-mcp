# PriceLabs MCP by usefulapi

Use your [PriceLabs](https://pricelabs.co) account from Claude, Cursor, or any MCP client. It reads your listings, prices, metrics, reservations and nudges, and it can change date overrides, pricing rules and nudges, or sync prices to your PMS. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://pricelabs.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://pricelabs.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http pricelabs https://pricelabs.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=pricelabs&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpricelabs.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "pricelabs": {
      "url": "https://pricelabs.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your PriceLabs credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/pricelabs/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **PriceLabs Customer API key** from Account Settings → API Details, after you turn on the API there. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `pricelabs_list_listings` | read | List listings |
| `pricelabs_search_listings` | read | Search listings (minimal) |
| `pricelabs_get_listing` | read | Get a listing |
| `pricelabs_get_listing_metrics` | read | Get listing performance metrics |
| `pricelabs_list_groups` | read | List groups |
| `pricelabs_get_group_listings` | read | Get listings in a group |
| `pricelabs_get_listing_overrides` | read | Get listing date overrides |
| `pricelabs_get_group_overrides` | read | Get group date overrides |
| `pricelabs_get_listing_prices` | read | Get listing prices |
| `pricelabs_get_price_sync_status` | read | Get price sync status |
| `pricelabs_get_reservations` | read | Get reservations |
| `pricelabs_list_nudges` | read | List nudges |
| `pricelabs_list_actions` | read | List actions |
| `pricelabs_get_listing_customizations` | read | Get listing customizations |
| `pricelabs_upsert_listing_overrides` | **write** | Add or update date overrides |
| `pricelabs_delete_listing_overrides` | **write** | Delete date overrides |
| `pricelabs_update_listing_customizations` | **write** | Update listing customizations |
| `pricelabs_sync_listing_prices` | **write** | Sync listing prices to the PMS |
| `pricelabs_accept_nudge` | **write** | Accept a nudge |
| `pricelabs_usage_status` | meta | Usage status (free-tier meter) |
| `pricelabs_request_feature` | meta | Request a missing feature |
| `pricelabs_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `pricelabs_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/pricelabs/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `pricelabs_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `pricelabs_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `pricelabs_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
