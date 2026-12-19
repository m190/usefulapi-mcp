# Whop MCP by usefulapi

Use your [Whop](https://whop.com) account from Claude, Cursor, or any MCP client. Read accounts, products, members, memberships, payments, invoices and reviews. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://whop.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://whop.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http whop https://whop.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=whop&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwhop.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "whop": {
      "url": "https://whop.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Whop account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/whop/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to Whop and approve access. The server stores the token per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `whop_get_current_user` | read | Get current user |
| `whop_list_accounts` | read | List accounts |
| `whop_get_account` | read | Get account |
| `whop_list_products` | read | List products |
| `whop_get_product` | read | Get product |
| `whop_list_variants` | read | List variants |
| `whop_get_variant` | read | Get variant |
| `whop_list_members` | read | List members |
| `whop_get_member` | read | Get member |
| `whop_list_memberships` | read | List memberships |
| `whop_get_membership` | read | Get membership |
| `whop_list_payments` | read | List payments |
| `whop_get_payment` | read | Get payment |
| `whop_get_payment_summary` | read | Get payment summary |
| `whop_list_invoices` | read | List invoices |
| `whop_list_reviews` | read | List reviews |
| `whop_usage_status` | meta | Usage status (free-tier meter) |
| `whop_request_feature` | meta | Request a missing feature |
| `whop_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `whop_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/whop/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `whop_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `whop_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `whop_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
