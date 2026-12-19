# PayWhirl MCP by usefulapi

Use your [PayWhirl](https://paywhirl.com) account from Claude, Cursor, or any MCP client. It reads customers, plans, subscriptions, invoices and charges, and can create or update customers and pause, unpause or cancel subscriptions. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://paywhirl.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://paywhirl.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http paywhirl https://paywhirl.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=paywhirl&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpaywhirl.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "paywhirl": {
      "url": "https://paywhirl.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your PayWhirl credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/paywhirl/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **PayWhirl API key** and **API secret**. Find both in PayWhirl under **Settings & Account → Developer → API Keys**; API access needs a paid PayWhirl plan or an API unlock. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `paywhirl_get_account` | read | Get account |
| `paywhirl_get_stats` | read | Get account statistics |
| `paywhirl_list_customers` | read | List customers |
| `paywhirl_get_customer` | read | Get a customer |
| `paywhirl_list_plans` | read | List plans |
| `paywhirl_get_plan` | read | Get a plan |
| `paywhirl_list_customer_subscriptions` | read | List a customer's subscriptions |
| `paywhirl_get_subscription` | read | Get a subscription |
| `paywhirl_list_subscribers` | read | List subscribers |
| `paywhirl_list_invoices` | read | List invoices |
| `paywhirl_get_invoice` | read | Get an invoice |
| `paywhirl_list_charges` | read | List charges |
| `paywhirl_get_charge` | read | Get a charge |
| `paywhirl_create_customer` | **write** | Create a customer |
| `paywhirl_update_customer` | **write** | Update a customer |
| `paywhirl_pause_subscription` | **write** | Pause a subscription |
| `paywhirl_unpause_subscription` | **write** | Unpause a subscription |
| `paywhirl_cancel_customer_subscription` | **write** | Cancel a subscription |
| `paywhirl_usage_status` | meta | Usage status (free-tier meter) |
| `paywhirl_request_feature` | meta | Request a missing feature |
| `paywhirl_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `paywhirl_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/paywhirl/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `paywhirl_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `paywhirl_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `paywhirl_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
