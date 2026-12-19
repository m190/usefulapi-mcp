# YoPlanning MCP by usefulapi

Use your [YoPlanning](https://yoplanning.pro) account from Claude, Cursor, or any MCP client. Read sessions, orders, payments, clients and staff, and create clients or block staff time. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://yoplanning.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://yoplanning.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http yoplanning https://yoplanning.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=yoplanning&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fyoplanning.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "yoplanning": {
      "url": "https://yoplanning.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your YoPlanning credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/yoplanning/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **YoPlanning API token** (Yoplanning preferences, section API YoPlanning) and an optional **team ID** (leave it empty when your token sees one team; with several teams, the login page lists them). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `yoplanning_list_teams` | read | List teams |
| `yoplanning_get_team` | read | Get team |
| `yoplanning_list_products` | read | List products |
| `yoplanning_get_product` | read | Get product |
| `yoplanning_list_online_products` | read | List online products |
| `yoplanning_get_online_product` | read | Get online product |
| `yoplanning_list_availabilities` | read | List availabilities |
| `yoplanning_get_session` | read | Get session |
| `yoplanning_get_session_group` | read | Get session group |
| `yoplanning_list_orders` | read | List orders |
| `yoplanning_get_order` | read | Get order |
| `yoplanning_list_order_payments` | read | List order payments |
| `yoplanning_list_payments` | read | List payments |
| `yoplanning_get_payment` | read | Get payment |
| `yoplanning_list_clients` | read | List clients |
| `yoplanning_get_client` | read | Get client |
| `yoplanning_list_members` | read | List members |
| `yoplanning_list_attendances` | read | List attendances |
| `yoplanning_list_resources` | read | List resources |
| `yoplanning_list_unavailabilities` | read | List unavailabilities |
| `yoplanning_list_cart_rules` | read | List cart rules |
| `yoplanning_create_client` | **write** | Create client |
| `yoplanning_update_client` | **write** | Update client |
| `yoplanning_create_unavailability` | **write** | Create unavailability |
| `yoplanning_cancel_order` | **write** | Cancel order |
| `yoplanning_usage_status` | meta | Usage status (free-tier meter) |
| `yoplanning_request_feature` | meta | Request a missing feature |
| `yoplanning_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `yoplanning_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/yoplanning/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `yoplanning_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `yoplanning_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `yoplanning_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
