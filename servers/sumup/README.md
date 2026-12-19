# SumUp MCP by usefulapi

Use your [SumUp](https://sumup.com) account from Claude, Cursor, or any MCP client. Read payments, transactions, payouts, point-of-sale sales and card readers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sumup.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sumup.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sumup https://sumup.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sumup&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsumup.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sumup": {
      "url": "https://sumup.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your SumUp credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sumup/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **SumUp secret API key** (Dashboard → Settings → For Developers → Toolkit → API Keys; use the secret key, not the public key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sumup_list_memberships` | read | List memberships |
| `sumup_get_merchant` | read | Get merchant profile |
| `sumup_list_persons` | read | List merchant persons |
| `sumup_list_members` | read | List merchant members |
| `sumup_list_roles` | read | List merchant roles |
| `sumup_list_checkouts` | read | List checkouts |
| `sumup_get_checkout` | read | Get a checkout |
| `sumup_get_payment_methods` | read | List available payment methods |
| `sumup_list_transactions` | read | List transactions |
| `sumup_get_transaction` | read | Get a transaction |
| `sumup_get_receipt` | read | Get a receipt |
| `sumup_list_payouts` | read | List payouts |
| `sumup_list_sales` | read | List sales |
| `sumup_get_sale` | read | Get a sale |
| `sumup_list_readers` | read | List card readers |
| `sumup_get_reader` | read | Get a card reader |
| `sumup_get_reader_status` | read | Get a card reader's status |
| `sumup_get_customer` | read | Get a customer |
| `sumup_usage_status` | meta | Usage status (free-tier meter) |
| `sumup_request_feature` | meta | Request a missing feature |
| `sumup_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sumup_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sumup/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sumup_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sumup_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sumup_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
