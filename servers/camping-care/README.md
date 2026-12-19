# Camping.care MCP by usefulapi

Use your [Camping.care](https://camping.care) account from Claude, Cursor, or any MCP client. It reads reservations, guests, accommodations, invoices and availability, and can confirm, check in, check out or cancel one reservation at a time. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://camping-care.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://camping-care.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http camping-care https://camping-care.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=camping-care&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcamping-care.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "camping-care": {
      "url": "https://camping-care.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Camping.care credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/camping-care/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Camping.care private API key**. Create it in Camping.care under **Settings → API keys**, with the users.get right ticked. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `campingcare_get_current_user` | read | Get the API key's user |
| `campingcare_list_administrations` | read | List administrations |
| `campingcare_list_accommodations` | read | List accommodations |
| `campingcare_get_accommodation` | read | Get an accommodation |
| `campingcare_list_reservations` | read | List reservations |
| `campingcare_get_reservation` | read | Get a reservation |
| `campingcare_get_contact` | read | Get a guest contact |
| `campingcare_get_invoice` | read | Get an invoice |
| `campingcare_check_availability` | read | Check availability |
| `campingcare_confirm_reservation` | **write** | Confirm a reservation |
| `campingcare_check_in_reservation` | **write** | Check in a reservation |
| `campingcare_check_out_reservation` | **write** | Check out a reservation |
| `campingcare_cancel_reservation` | **write** | Cancel a reservation |
| `campingcare_usage_status` | meta | Usage status (free-tier meter) |
| `campingcare_request_feature` | meta | Request a missing feature |
| `campingcare_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `campingcare_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/camping-care/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `campingcare_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `campingcare_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `campingcare_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
