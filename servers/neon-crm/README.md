# Neon CRM MCP by usefulapi

Use [Neon CRM](https://neonone.com/products/neon-crm/) from Claude, Cursor, or any MCP client — search accounts, donations, memberships, events and campaigns, and create or update accounts and activities.
Hosted, no local install: connect with your own Neon CRM credentials.

**Live endpoint:** `https://neon-crm.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/neon-crm

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://neon-crm.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http neon-crm https://neon-crm.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=neon-crm&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fneon-crm.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "neon-crm": {
      "url": "https://neon-crm.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Neon CRM credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/neon-crm/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Neon CRM organization ID and API key** (Settings → User Management → API access).
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `neon_get_organization_profile` | read | Get the organization profile |
| `neon_list_accounts` | read | List accounts |
| `neon_get_account` | read | Get one account |
| `neon_list_search_fields` | read | List search or output fields |
| `neon_search` | read | Search records |
| `neon_list_account_donations` | read | List an account's donations |
| `neon_list_account_memberships` | read | List an account's memberships |
| `neon_list_account_event_registrations` | read | List an account's event registrations |
| `neon_get_donation` | read | Get one donation |
| `neon_get_membership` | read | Get one membership |
| `neon_list_membership_levels` | read | List membership levels |
| `neon_list_events` | read | List events |
| `neon_get_event` | read | Get one event |
| `neon_list_event_registrations` | read | List an event's registrations |
| `neon_list_campaigns` | read | List campaigns |
| `neon_get_campaign` | read | Get one campaign |
| `neon_get_activity` | read | Get one activity |
| `neon_list_properties` | read | List lookup values |
| `neon_create_account` | **write** | Create an account |
| `neon_update_account` | **write** | Update an account |
| `neon_record_cash_donation` | **write** | Record an offline cash donation |
| `neon_create_activity` | **write** | Log an activity |
| `neon_update_activity` | **write** | Update an activity |
| `neon_usage_status` | meta | Usage status (free-tier meter) |
| `neon_request_feature` | meta | Request a missing feature |
| `neon_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `neon_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/neon-crm/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `neon_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `neon_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `neon_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Neon CRM.
