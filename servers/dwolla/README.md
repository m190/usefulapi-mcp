# Dwolla MCP by usefulapi

Use your [Dwolla](https://www.dwolla.com) account from Claude, Cursor, or any MCP client. It reads accounts, customers, funding sources, transfers, mass payments, events and alerts, and makes no changes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://dwolla.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://dwolla.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http dwolla https://dwolla.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=dwolla&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdwolla.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "dwolla": {
      "url": "https://dwolla.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Dwolla credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/dwolla/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **environment** (sandbox or production) that matches your keys, and the **application key (client ID)** and **application secret (client secret)** from the Applications page of the Dwolla dashboard. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `dwolla_get_account` | read | Get the account |
| `dwolla_list_account_transfers` | read | List account transfers |
| `dwolla_list_account_funding_sources` | read | List account funding sources |
| `dwolla_list_account_mass_payments` | read | List account mass payments |
| `dwolla_search_customers` | read | Search customers |
| `dwolla_get_customer` | read | Get a customer |
| `dwolla_list_customer_transfers` | read | List customer transfers |
| `dwolla_list_customer_funding_sources` | read | List customer funding sources |
| `dwolla_list_customer_mass_payments` | read | List customer mass payments |
| `dwolla_list_customer_beneficial_owners` | read | List beneficial owners |
| `dwolla_get_beneficial_ownership_status` | read | Get beneficial ownership status |
| `dwolla_list_customer_documents` | read | List customer documents |
| `dwolla_get_document` | read | Get a verification document |
| `dwolla_get_funding_source` | read | Get a funding source |
| `dwolla_get_funding_source_balance` | read | Get a funding source balance |
| `dwolla_get_transfer` | read | Get a transfer |
| `dwolla_get_transfer_failure` | read | Get a transfer failure reason |
| `dwolla_list_transfer_fees` | read | List transfer fees |
| `dwolla_get_mass_payment` | read | Get a mass payment |
| `dwolla_list_mass_payment_items` | read | List mass payment items |
| `dwolla_list_events` | read | List events |
| `dwolla_get_event` | read | Get an event |
| `dwolla_list_alerts` | read | List alerts |
| `dwolla_list_webhook_subscriptions` | read | List webhook subscriptions |
| `dwolla_list_business_classifications` | read | List business classifications |
| `dwolla_usage_status` | meta | Usage status (free-tier meter) |
| `dwolla_request_feature` | meta | Request a missing feature |
| `dwolla_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `dwolla_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/dwolla/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `dwolla_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `dwolla_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `dwolla_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
