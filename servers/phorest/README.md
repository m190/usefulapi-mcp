# Phorest MCP by usefulapi

Use your [Phorest](https://www.phorest.com) account from Claude, Cursor, or any MCP client. It reads clients, appointments, open slots, staff and products, and it can book, cancel and create clients or vouchers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://phorest.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://phorest.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http phorest https://phorest.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=phorest&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fphorest.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "phorest": {
      "url": "https://phorest.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Phorest credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/phorest/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **API username**, **API password** and **business id** from Phorest Support, and your **region**. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `phorest_list_branches` | read | List branches |
| `phorest_list_staff` | read | List staff |
| `phorest_list_services` | read | List services |
| `phorest_list_service_categories` | read | List service categories |
| `phorest_list_clients` | read | List or search clients |
| `phorest_get_client` | read | Get client |
| `phorest_get_client_service_history` | read | Get client service history |
| `phorest_create_client` | **write** | Create client |
| `phorest_update_client` | **write** | Update client |
| `phorest_list_appointments` | read | List appointments |
| `phorest_get_appointment` | read | Get appointment |
| `phorest_check_availability` | read | Find available appointment times |
| `phorest_create_booking` | **write** | Create booking |
| `phorest_cancel_appointments` | **write** | Cancel appointments |
| `phorest_cancel_booking` | **write** | Cancel booking |
| `phorest_add_booking_note` | **write** | Add booking note |
| `phorest_list_products` | read | List products |
| `phorest_list_vouchers` | read | List vouchers |
| `phorest_get_voucher` | read | Get voucher |
| `phorest_create_voucher` | **write** | Create voucher |
| `phorest_list_reviews` | read | List reviews |
| `phorest_list_leads` | read | List leads |
| `phorest_usage_status` | meta | Usage status (free-tier meter) |
| `phorest_request_feature` | meta | Request a missing feature |
| `phorest_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `phorest_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/phorest/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `phorest_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `phorest_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `phorest_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
