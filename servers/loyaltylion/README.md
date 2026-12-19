# LoyaltyLion MCP by usefulapi

Use your [LoyaltyLion](https://loyaltylion.com) account from Claude, Cursor, or any MCP client. It reads customers, points, rewards, orders and activities, and it can add points to or remove points from one customer. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://loyaltylion.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://loyaltylion.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http loyaltylion https://loyaltylion.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=loyaltylion&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Floyaltylion.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "loyaltylion": {
      "url": "https://loyaltylion.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your LoyaltyLion credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/loyaltylion/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **LoyaltyLion Program API key** (LoyaltyLion → Settings → API keys), with the scopes you need. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `loyaltylion_whoami` | read | Check the API key |
| `loyaltylion_list_sites` | read | List sites |
| `loyaltylion_list_customers` | read | List customers |
| `loyaltylion_list_customer_transactions` | read | List a customer's points transactions |
| `loyaltylion_list_available_rewards` | read | List a customer's available rewards |
| `loyaltylion_list_orders` | read | List orders |
| `loyaltylion_get_order` | read | Get an order |
| `loyaltylion_list_transactions` | read | List points transactions |
| `loyaltylion_list_activities` | read | List activities |
| `loyaltylion_list_webhooks` | read | List webhooks |
| `loyaltylion_list_unsubscribes` | read | List email unsubscribes |
| `loyaltylion_add_points` | **write** | Add points to a customer |
| `loyaltylion_remove_points` | **write** | Remove points from a customer |
| `loyaltylion_usage_status` | meta | Usage status (free-tier meter) |
| `loyaltylion_request_feature` | meta | Request a missing feature |
| `loyaltylion_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `loyaltylion_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/loyaltylion/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `loyaltylion_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `loyaltylion_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `loyaltylion_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
