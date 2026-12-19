# Smile.io MCP by usefulapi

Use [Smile.io](https://smile.io) from Claude, Cursor, or any MCP client — look up loyalty customers, points balances and history, ways to earn and redeem, issued rewards and VIP tiers, and adjust points.
Hosted, no local install: connect with your own Smile.io credentials.

**Live endpoint:** `https://smile-io.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/smile-io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://smile-io.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http smile-io https://smile-io.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=smile-io&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsmile-io.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "smile-io": {
      "url": "https://smile-io.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Smile.io credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/smile-io/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Smile.io merchant API key** (Smile Admin → Settings → Developer tools → API keys).
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `smile_list_customers` | read | List customers |
| `smile_get_customer` | read | Get a customer |
| `smile_list_points_transactions` | read | List points transactions |
| `smile_get_points_transaction` | read | Get a points transaction |
| `smile_list_points_products` | read | List points products (ways to redeem) |
| `smile_get_points_product` | read | Get a points product |
| `smile_list_reward_fulfillments` | read | List reward fulfillments |
| `smile_list_earning_rules` | read | List earning rules (ways to earn) |
| `smile_list_vip_tiers` | read | List VIP tiers |
| `smile_get_points_settings` | read | Get points settings |
| `smile_get_referral_settings` | read | Get referral settings |
| `smile_create_points_transaction` | **write** | Adjust a customer's points balance |
| `smile_create_activity` | **write** | Record a customer activity |
| `smile_purchase_points_product` | **write** | Redeem a customer's points for a reward |
| `smile_usage_status` | meta | Usage status (free-tier meter) |
| `smile_request_feature` | meta | Request a missing feature |
| `smile_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `smile_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/smile-io/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `smile_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `smile_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `smile_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Smile.io.
