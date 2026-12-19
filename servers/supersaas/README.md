# SuperSaaS MCP by usefulapi

Use your [SuperSaaS](https://www.supersaas.com) account from Claude, Cursor, or any MCP client. It reads schedules, resources, users, forms, appointments, open slots and promotion codes, and it can create or move one appointment. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://supersaas.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://supersaas.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http supersaas https://supersaas.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=supersaas&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsupersaas.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "supersaas": {
      "url": "https://supersaas.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your SuperSaaS credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/supersaas/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **SuperSaaS account name** and an **account API key** (Account Info page, at the bottom: click Generate). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `supersaas_list_schedules` | read | List schedules |
| `supersaas_list_resources` | read | List resources of a schedule |
| `supersaas_list_fields` | read | List custom fields of a schedule |
| `supersaas_list_groups` | read | List user groups |
| `supersaas_list_forms` | read | List forms |
| `supersaas_get_form` | read | Get a form or a completed form |
| `supersaas_list_users` | read | List users |
| `supersaas_get_user` | read | Get a user |
| `supersaas_list_bookings` | read | List appointments in a time range |
| `supersaas_get_booking` | read | Get an appointment |
| `supersaas_list_changes` | read | List recent appointment changes |
| `supersaas_get_availability` | read | List free spaces |
| `supersaas_get_agenda` | read | List one user's appointments |
| `supersaas_list_slots` | read | List capacity slots |
| `supersaas_list_promotions` | read | List promotion codes |
| `supersaas_create_booking` | **write** | Create an appointment |
| `supersaas_update_booking` | **write** | Change an appointment |
| `supersaas_usage_status` | meta | Usage status (free-tier meter) |
| `supersaas_request_feature` | meta | Request a missing feature |
| `supersaas_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `supersaas_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/supersaas/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `supersaas_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `supersaas_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `supersaas_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
