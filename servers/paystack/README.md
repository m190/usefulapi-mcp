# Paystack MCP by usefulapi

Use your [Paystack](https://paystack.com) account from Claude, Cursor, or any MCP client. Read transactions, refunds, disputes and settlements, and manage customers, payment requests, checkouts and subscriptions. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://paystack.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://paystack.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http paystack https://paystack.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=paystack&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpaystack.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "paystack": {
      "url": "https://paystack.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Paystack credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/paystack/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Paystack secret or restricted key** (Developers overview page of the Paystack dashboard). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `paystack_list_transactions` | read | List transactions |
| `paystack_fetch_transaction` | read | Get a transaction |
| `paystack_verify_transaction` | read | Verify a transaction by reference |
| `paystack_transaction_timeline` | read | Get a transaction timeline |
| `paystack_transaction_totals` | read | Get transaction totals |
| `paystack_list_customers` | read | List customers |
| `paystack_fetch_customer` | read | Get a customer |
| `paystack_create_customer` | **write** | Create a customer |
| `paystack_list_subscriptions` | read | List subscriptions |
| `paystack_fetch_subscription` | read | Get a subscription |
| `paystack_disable_subscription` | **write** | Disable a subscription |
| `paystack_list_plans` | read | List plans |
| `paystack_fetch_plan` | read | Get a plan |
| `paystack_list_payment_requests` | read | List payment requests |
| `paystack_fetch_payment_request` | read | Get a payment request |
| `paystack_create_payment_request` | **write** | Create a payment request |
| `paystack_initialize_transaction` | **write** | Initialize a payment |
| `paystack_list_products` | read | List products |
| `paystack_list_refunds` | read | List refunds |
| `paystack_fetch_refund` | read | Get a refund |
| `paystack_list_disputes` | read | List disputes |
| `paystack_fetch_dispute` | read | Get a dispute |
| `paystack_fetch_balance` | read | Get the balance |
| `paystack_balance_ledger` | read | Get the balance ledger |
| `paystack_list_settlements` | read | List settlements |
| `paystack_list_settlement_transactions` | read | List transactions in a settlement |
| `paystack_list_banks` | read | List banks |
| `paystack_usage_status` | meta | Usage status (free-tier meter) |
| `paystack_request_feature` | meta | Request a missing feature |
| `paystack_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `paystack_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/paystack/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `paystack_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `paystack_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `paystack_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
