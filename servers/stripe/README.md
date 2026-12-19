# Stripe MCP by usefulapi

Use your [Stripe](https://stripe.com) account from Claude, Cursor, or any MCP client. Read the account of the key, balances, customers, payments, subscriptions, invoices, disputes and payouts. It cannot change data. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://stripe.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://stripe.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http stripe https://stripe.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=stripe&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fstripe.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "stripe": {
      "url": "https://stripe.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Stripe credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/stripe/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Stripe restricted or secret key** (Stripe Dashboard → API keys; a restricted key with read access is enough). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `stripe_get_account` | read | Get account |
| `stripe_get_balance` | read | Get balance |
| `stripe_list_customers` | read | List customers |
| `stripe_search_customers` | read | Search customers |
| `stripe_get_customer` | read | Get customer |
| `stripe_list_payment_intents` | read | List payment intents |
| `stripe_get_payment_intent` | read | Get payment intent |
| `stripe_list_charges` | read | List charges |
| `stripe_get_charge` | read | Get charge |
| `stripe_list_refunds` | read | List refunds |
| `stripe_list_disputes` | read | List disputes |
| `stripe_list_subscriptions` | read | List subscriptions |
| `stripe_get_subscription` | read | Get subscription |
| `stripe_list_invoices` | read | List invoices |
| `stripe_get_invoice` | read | Get invoice |
| `stripe_list_products` | read | List products |
| `stripe_list_prices` | read | List prices |
| `stripe_list_payouts` | read | List payouts |
| `stripe_list_balance_transactions` | read | List balance transactions |
| `stripe_usage_status` | meta | Usage status (free-tier meter) |
| `stripe_request_feature` | meta | Request a missing feature |
| `stripe_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `stripe_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/stripe/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `stripe_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `stripe_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `stripe_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
