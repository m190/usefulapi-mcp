# Partnero MCP by usefulapi

Use your [Partnero](https://www.partnero.com) account from Claude, Cursor, or any MCP client. Read partners, sales and commissions. Create or update partners, and submit leads. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://partnero.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://partnero.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http partnero https://partnero.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=partnero&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpartnero.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "partnero": {
      "url": "https://partnero.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Partnero credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/partnero/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Partnero API key** (Partnero → Integration → API → Create API key; each key covers one program). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `partnero_get_program` | read | Get program |
| `partnero_get_program_overview` | read | Get program overview |
| `partnero_list_partners` | read | List partners |
| `partnero_search_partners` | read | Search partners |
| `partnero_get_partner` | read | Get partner |
| `partnero_list_referral_links` | read | List referral links |
| `partnero_create_partner` | **write** | Create partner |
| `partnero_update_partner` | **write** | Update partner |
| `partnero_list_customers` | read | List customers |
| `partnero_search_customers` | read | Search customers |
| `partnero_get_customer` | read | Get customer |
| `partnero_list_transactions` | read | List transactions |
| `partnero_get_transaction` | read | Get transaction |
| `partnero_list_rewards` | read | List rewards |
| `partnero_get_reward` | read | Get reward |
| `partnero_list_leads` | read | List leads |
| `partnero_create_lead` | **write** | Create lead |
| `partnero_list_payout_requests` | read | List payout requests |
| `partnero_search_payout_requests` | read | Search payout requests |
| `partnero_get_payout_request` | read | Get payout request |
| `partnero_usage_status` | meta | Usage status (free-tier meter) |
| `partnero_request_feature` | meta | Request a missing feature |
| `partnero_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `partnero_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/partnero/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `partnero_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `partnero_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `partnero_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
