# Openprovider MCP by usefulapi

Use your [Openprovider](https://www.openprovider.com) account from Claude, Cursor, or any MCP client. Read domains, DNS zones, customers, invoices and SSL orders, and check domain availability and prices, without changing anything. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://openprovider.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://openprovider.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http openprovider https://openprovider.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=openprovider&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fopenprovider.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "openprovider": {
      "url": "https://openprovider.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Openprovider credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/openprovider/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **API user name** and **API user password** of an API user in an active Openprovider reseller account (Account overview → Contact persons → API tab, with API access on and two-factor authentication off). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `openprovider_get_reseller` | read | Get reseller account |
| `openprovider_list_domains` | read | List domains |
| `openprovider_get_domain` | read | Get domain |
| `openprovider_check_domain_availability` | read | Check domain availability |
| `openprovider_suggest_domain_names` | read | Suggest domain names |
| `openprovider_get_domain_price` | read | Get domain price |
| `openprovider_list_tlds` | read | List TLDs |
| `openprovider_get_tld` | read | Get TLD |
| `openprovider_list_dns_zones` | read | List DNS zones |
| `openprovider_get_dns_zone` | read | Get DNS zone |
| `openprovider_list_dns_zone_records` | read | List DNS zone records |
| `openprovider_list_customers` | read | List customers |
| `openprovider_get_customer` | read | Get customer |
| `openprovider_list_contacts` | read | List contacts |
| `openprovider_get_contact` | read | Get contact |
| `openprovider_list_invoices` | read | List invoices |
| `openprovider_list_transactions` | read | List transactions |
| `openprovider_list_ssl_products` | read | List SSL products |
| `openprovider_list_ssl_orders` | read | List SSL orders |
| `openprovider_get_ssl_order` | read | Get SSL order |
| `openprovider_usage_status` | meta | Usage status (free-tier meter) |
| `openprovider_request_feature` | meta | Request a missing feature |
| `openprovider_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `openprovider_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/openprovider/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `openprovider_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `openprovider_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `openprovider_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
