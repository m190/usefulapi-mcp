# Polar MCP by usefulapi

Products, customers, orders, subscriptions, benefits, revenue metrics and refunds. Hosted, no local install.

**Live endpoint:** `https://polar-sh.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://polar-sh.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http polar-sh https://polar-sh.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=polar-sh&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpolar-sh.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "polar-sh": {
      "url": "https://polar-sh.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Polar credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/polar-sh/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your **Polar credentials**. They are validated,
stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `polar_list_organizations` | read | List organisations |
| `polar_list_products` | read | List products |
| `polar_get_product` | read | Get one product |
| `polar_list_customers` | read | List customers |
| `polar_get_customer` | read | Get one customer |
| `polar_get_customer_state` | read | Get a customer's full state |
| `polar_get_customer_state_by_external_id` | read | Get a customer's state by your own id |
| `polar_list_orders` | read | List orders |
| `polar_get_order` | read | Get one order |
| `polar_list_subscriptions` | read | List subscriptions |
| `polar_get_subscription` | read | Get one subscription |
| `polar_get_metrics` | read | Get revenue metrics |
| `polar_list_benefits` | read | List benefits |
| `polar_list_benefit_grants` | read | List grants of a benefit |
| `polar_list_discounts` | read | List discounts |
| `polar_list_refunds` | read | List refunds |
| `polar_list_license_keys` | read | List licence keys |
| `polar_list_meters` | read | List usage meters |
| `polar_get_meter_quantities` | read | Get a meter's quantities |
| `polar_list_events` | read | List usage events |
| `polar_list_webhook_deliveries` | read | List webhook deliveries |
| `polar_list_webhook_endpoints` | read | List webhook endpoints |
| `polar_redeliver_webhook_event` | **write** | Redeliver a webhook event |
| `polar_create_refund` | **write** | Refund an order |
| `polar_cancel_subscription` | **write** | Cancel a subscription |
| `polar_create_checkout_link` | **write** | Create a checkout link |
| `polar_sh_usage_status` | meta | Usage status (free-tier meter) |
| `polar_sh_request_feature` | meta | Request a missing feature |
| `polar_sh_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `polar_sh_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/polar-sh/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `polar_sh_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `polar_sh_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `polar_sh_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT
