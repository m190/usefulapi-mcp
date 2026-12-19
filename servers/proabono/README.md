# ProAbono MCP by usefulapi

Use your [ProAbono](https://proabono.com) account from Claude, Cursor, or any MCP client. The server reads customers, subscriptions, offers, usage and invoices, and can create or update a customer. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://proabono.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://proabono.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http proabono https://proabono.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=proabono&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fproabono.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "proabono": {
      "url": "https://proabono.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ProAbono credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/proabono/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **business number** (the digits in your API endpoint), the **agent key** and the **API key** from the ProAbono BackOffice under Integration → API. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `proabono_list_customers` | read | List customers |
| `proabono_get_customer` | read | Get customer |
| `proabono_get_customer_billing_address` | read | Get customer billing address |
| `proabono_get_customer_payment_settings` | read | Get customer payment settings |
| `proabono_upsert_customer` | **write** | Create or update customer |
| `proabono_list_customer_balance_lines` | read | List balance lines |
| `proabono_list_subscriptions` | read | List subscriptions |
| `proabono_get_subscription` | read | Get subscription |
| `proabono_list_offers` | read | List offers |
| `proabono_get_offer` | read | Get offer |
| `proabono_list_features` | read | List features |
| `proabono_get_feature` | read | Get feature |
| `proabono_get_customer_usage` | read | Get customer usage |
| `proabono_list_customer_usages` | read | List customer usages |
| `proabono_list_invoices` | read | List invoices |
| `proabono_get_invoice` | read | Get invoice |
| `proabono_usage_status` | meta | Usage status (free-tier meter) |
| `proabono_request_feature` | meta | Request a missing feature |
| `proabono_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `proabono_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/proabono/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `proabono_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `proabono_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `proabono_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
