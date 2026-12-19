# Recharge MCP by usefulapi

**Live endpoint:** `https://recharge.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://recharge.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http recharge https://recharge.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=recharge&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frecharge.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "recharge": {
      "url": "https://recharge.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Recharge credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/recharge/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your **Recharge API token** (Recharge → Apps → API tokens).
It's validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `recharge_get_store` | read | Get store |
| `recharge_list_subscriptions` | read | List subscriptions |
| `recharge_get_subscription` | read | Get subscription |
| `recharge_list_customers` | read | List customers |
| `recharge_get_customer` | read | Get customer |
| `recharge_list_charges` | read | List charges |
| `recharge_get_charge` | read | Get charge |
| `recharge_list_orders` | read | List orders |
| `recharge_get_order` | read | Get order |
| `recharge_list_onetimes` | read | List one-times |
| `recharge_list_products` | read | List products |
| `recharge_list_addresses` | read | List addresses |
| `recharge_skip_charge` | **write** | Skip charge |
| `recharge_cancel_customer_subscription` | **write** | Cancel subscription |
| `recharge_activate_subscription` | **write** | Activate subscription |
| `recharge_usage_status` | meta | Usage status (free-tier meter) |
| `recharge_request_feature` | meta | Request a missing feature |
| `recharge_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `recharge_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/recharge/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `recharge_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `recharge_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `recharge_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License
