# Basimob MCP by usefulapi

Use your [Basimob](https://basimob.app) account from Claude, Cursor, or any MCP client. Read leads, properties, sales, financing, rentals and the agenda, and add leads, notes, tasks and appointments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://basimob.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://basimob.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http basimob https://basimob.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=basimob&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbasimob.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "basimob": {
      "url": "https://basimob.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Basimob credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/basimob/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Basimob API key** (create it in the Basimob CRM, with the key's IP restriction left empty). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `basimob_get_account` | read | Get the account behind this key |
| `basimob_list_leads` | read | List leads |
| `basimob_get_lead` | read | Get a lead |
| `basimob_list_activities` | read | List activities |
| `basimob_list_properties` | read | List properties |
| `basimob_get_property` | read | Get a property |
| `basimob_list_developments` | read | List developments |
| `basimob_get_development` | read | Get a development |
| `basimob_list_owners` | read | List property owners |
| `basimob_list_sales` | read | List sales |
| `basimob_get_sale` | read | Get a sale |
| `basimob_list_financing_proposals` | read | List financing proposals |
| `basimob_get_financing_proposal` | read | Get a financing proposal |
| `basimob_list_simulations` | read | List financing simulations |
| `basimob_list_agenda` | read | List appointments |
| `basimob_list_tasks` | read | List tasks |
| `basimob_list_rental_contracts` | read | List rental contracts |
| `basimob_get_rental_contract` | read | Get a rental contract |
| `basimob_list_rent_payments` | read | List rent installments |
| `basimob_list_inspections` | read | List inspections |
| `basimob_list_occurrences` | read | List rental occurrences |
| `basimob_list_financial_entries` | read | List financial entries |
| `basimob_list_team` | read | List team members |
| `basimob_list_goals` | read | List goals |
| `basimob_list_webhooks` | read | List webhook subscriptions |
| `basimob_create_lead` | **write** | Create a lead |
| `basimob_add_lead_note` | **write** | Add a note to a lead |
| `basimob_move_lead_stage` | **write** | Move a lead to another stage |
| `basimob_create_task` | **write** | Create a task |
| `basimob_schedule_appointment` | **write** | Schedule an appointment |
| `basimob_usage_status` | meta | Usage status (free-tier meter) |
| `basimob_request_feature` | meta | Request a missing feature |
| `basimob_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `basimob_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/basimob/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `basimob_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `basimob_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `basimob_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
