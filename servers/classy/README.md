# GoFundMe Pro MCP by usefulapi

Use your [GoFundMe Pro](https://pro.gofundme.com/) (formerly Classy) account from Claude, Cursor, or any MCP client. Read campaigns, donations, supporters, recurring plans and fundraising pages from your organization. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://classy.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://classy.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http classy https://classy.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=classy&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fclassy.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "classy": {
      "url": "https://classy.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your GoFundMe Pro credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/classy/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Client ID** and **Client secret** of a GoFundMe Pro API app (in GoFundMe Pro, open the **API** tab, name an application and generate credentials). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `classy_list_organizations` | read | List organizations |
| `classy_list_campaigns` | read | List campaigns |
| `classy_get_campaign` | read | Get a campaign |
| `classy_list_campaign_transactions` | read | List campaign transactions |
| `classy_list_campaign_supporters` | read | List campaign supporters |
| `classy_list_campaign_fundraising_pages` | read | List campaign fundraising pages |
| `classy_list_campaign_fundraising_teams` | read | List campaign fundraising teams |
| `classy_list_campaign_registrations` | read | List campaign registrations |
| `classy_list_campaign_activity` | read | List campaign activity |
| `classy_list_transactions` | read | List transactions |
| `classy_get_transaction` | read | Get a transaction |
| `classy_list_transaction_items` | read | List transaction items |
| `classy_list_supporters` | read | List supporters |
| `classy_get_supporter` | read | Get a supporter |
| `classy_list_recurring_donation_plans` | read | List recurring donation plans |
| `classy_get_recurring_donation_plan` | read | Get a recurring donation plan |
| `classy_list_recurring_donation_plan_transactions` | read | List a recurring plan's transactions |
| `classy_list_fundraising_pages` | read | List fundraising pages |
| `classy_get_fundraising_page` | read | Get a fundraising page |
| `classy_list_fundraising_page_donors` | read | List a fundraising page's donations |
| `classy_get_fundraising_page_overview` | read | Get fundraising page overview |
| `classy_list_fundraising_teams` | read | List fundraising teams |
| `classy_get_fundraising_team` | read | Get a fundraising team |
| `classy_list_fundraising_team_donors` | read | List a fundraising team's donations |
| `classy_list_designations` | read | List designations |
| `classy_list_registrations` | read | List registrations |
| `classy_usage_status` | meta | Usage status (free-tier meter) |
| `classy_request_feature` | meta | Request a missing feature |
| `classy_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `classy_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/classy/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `classy_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `classy_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `classy_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
