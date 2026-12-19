# KennelBooker MCP by usefulapi

Use your [KennelBooker](https://kennelbooker.com) account from Claude, Cursor, or any MCP client. Read bookings, arrivals, departures, customers and pet care records, without changing anything. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://kennel-booker.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://kennel-booker.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http kennel-booker https://kennel-booker.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=kennel-booker&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fkennel-booker.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "kennel-booker": {
      "url": "https://kennel-booker.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your KennelBooker credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/kennel-booker/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **KennelBooker API key**, found under Settings → API. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `kennelbooker_list_bookings` | read | List bookings |
| `kennelbooker_get_booking` | read | Get a booking |
| `kennelbooker_list_arrivals` | read | List arrivals for a date |
| `kennelbooker_list_departures` | read | List departures for a date |
| `kennelbooker_list_customers` | read | List customers |
| `kennelbooker_get_customer` | read | Get a customer |
| `kennelbooker_list_customer_pets` | read | List a customer's pets |
| `kennelbooker_list_customer_bookings` | read | List a customer's bookings |
| `kennelbooker_list_pets` | read | List pets |
| `kennelbooker_get_pet` | read | Get a pet |
| `kennelbooker_check_api_status` | read | Check API status |
| `kennelbooker_usage_status` | meta | Usage status (free-tier meter) |
| `kennelbooker_request_feature` | meta | Request a missing feature |
| `kennelbooker_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `kennelbooker_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/kennel-booker/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `kennelbooker_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `kennelbooker_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `kennelbooker_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
