# SmartMoving MCP by usefulapi

Use your [SmartMoving](https://www.smartmoving.com) account from Claude, Cursor, or any MCP client. Read leads, customers, quotes, jobs and crew schedules, and create leads, customers and follow-ups. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://smartmoving.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://smartmoving.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http smartmoving https://smartmoving.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=smartmoving&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsmartmoving.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "smartmoving": {
      "url": "https://smartmoving.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your SmartMoving credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/smartmoving/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **SmartMoving Open API key**. Turn the API on in SmartMoving at Settings → Integrations → Integration Library → SmartMoving API → Manage → API. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `smartmoving_list_customers` | read | List customers |
| `smartmoving_get_customer` | read | Get a customer |
| `smartmoving_list_customer_opportunities` | read | List a customer's opportunities |
| `smartmoving_list_leads` | read | List leads |
| `smartmoving_get_lead` | read | Get a lead |
| `smartmoving_get_opportunity` | read | Get an opportunity |
| `smartmoving_get_opportunity_audit_activity` | read | Get an opportunity's audit activity |
| `smartmoving_get_opportunity_by_quote_number` | read | Get an opportunity by quote number |
| `smartmoving_get_opportunity_payments` | read | List an opportunity's payments |
| `smartmoving_list_opportunity_jobs` | read | List an opportunity's jobs |
| `smartmoving_get_job` | read | Get a job |
| `smartmoving_list_crew_member_jobs` | read | List jobs of a crew member |
| `smartmoving_list_crew_members` | read | List crew members |
| `smartmoving_get_crew_member` | read | Get a crew member |
| `smartmoving_list_branches` | read | List branches |
| `smartmoving_list_referral_sources` | read | List referral sources |
| `smartmoving_list_move_sizes` | read | List move sizes |
| `smartmoving_list_lost_reasons` | read | List lost reasons |
| `smartmoving_list_follow_ups` | read | List follow-ups |
| `smartmoving_get_follow_up` | read | Get a follow-up |
| `smartmoving_create_customer` | **write** | Create a customer |
| `smartmoving_create_lead` | **write** | Create a lead |
| `smartmoving_create_follow_up` | **write** | Create a follow-up |
| `smartmoving_update_opportunity_referral_source` | **write** | Update an opportunity's referral source |
| `smartmoving_usage_status` | meta | Usage status (free-tier meter) |
| `smartmoving_request_feature` | meta | Request a missing feature |
| `smartmoving_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `smartmoving_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/smartmoving/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `smartmoving_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `smartmoving_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `smartmoving_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
