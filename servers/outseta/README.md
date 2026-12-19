# Outseta MCP by usefulapi

Use your [Outseta](https://www.outseta.com) account from Claude, Cursor, or any MCP client. Read-only access to CRM accounts and deals, billing subscriptions and invoices, email lists, support cases and knowledge base articles. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://outseta.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://outseta.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http outseta https://outseta.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=outseta&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Foutseta.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "outseta": {
      "url": "https://outseta.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Outseta credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/outseta/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Outseta account name** (the part before `.outseta.com`), an **API key** and an **API secret** (Settings → Integrations → API Keys; the secret is shown only once). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `outseta_list_accounts` | read | List accounts |
| `outseta_get_account` | read | Get an account |
| `outseta_list_people` | read | List people |
| `outseta_get_person` | read | Get a person |
| `outseta_list_deals` | read | List deals |
| `outseta_get_deal` | read | Get a deal |
| `outseta_list_subscriptions` | read | List subscriptions |
| `outseta_list_invoices` | read | List invoices |
| `outseta_get_invoice` | read | Get an invoice |
| `outseta_list_products` | read | List products |
| `outseta_get_product` | read | Get a product |
| `outseta_list_coupons` | read | List coupons |
| `outseta_get_coupon` | read | Get a coupon |
| `outseta_list_email_lists` | read | List email lists |
| `outseta_get_email_list` | read | Get an email list |
| `outseta_list_email_list_subscribers` | read | List email list subscribers |
| `outseta_list_broadcasts` | read | List broadcasts |
| `outseta_get_broadcast` | read | Get a broadcast |
| `outseta_list_support_cases` | read | List support cases |
| `outseta_get_support_case` | read | Get a support case |
| `outseta_list_knowledge_articles` | read | List knowledge base articles |
| `outseta_get_knowledge_article` | read | Get a knowledge base article |
| `outseta_list_tags` | read | List tags |
| `outseta_list_attribute_definitions` | read | List custom attribute definitions |
| `outseta_list_activities` | read | List activities |
| `outseta_usage_status` | meta | Usage status (free-tier meter) |
| `outseta_request_feature` | meta | Request a missing feature |
| `outseta_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `outseta_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/outseta/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `outseta_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `outseta_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `outseta_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
