# Chargebee MCP by usefulapi

Query and manage your Chargebee subscription billing from Claude, Cursor, or any MCP client. Hosted, no local install — connect with your Chargebee API key.

**Live endpoint:** `https://chargebee.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/chargebee

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://chargebee.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http chargebee https://chargebee.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=chargebee&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fchargebee.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "chargebee": {
      "url": "https://chargebee.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Chargebee credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/chargebee/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your Chargebee API key and site. It's validated, stored per-user, and scoped to you.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `chargebee_list_customers` | read | List customers |
| `chargebee_get_customer` | read | Get customer |
| `chargebee_list_subscriptions` | read | List subscriptions |
| `chargebee_get_subscription` | read | Get subscription |
| `chargebee_list_invoices` | read | List invoices |
| `chargebee_get_invoice` | read | Get invoice |
| `chargebee_list_items` | read | List items |
| `chargebee_list_item_prices` | read | List item prices |
| `chargebee_list_transactions` | read | List transactions |
| `chargebee_list_credit_notes` | read | List credit notes |
| `chargebee_list_coupons` | read | List coupons |
| `chargebee_create_customer` | **write** | Create customer |
| `chargebee_update_customer` | **write** | Update customer |
| `chargebee_usage_status` | meta | Usage status (free-tier meter) |
| `chargebee_request_feature` | meta | Request a missing feature |
| `chargebee_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `chargebee_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/chargebee/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `chargebee_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `chargebee_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `chargebee_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
