# Recranet MCP by usefulapi

Use your [Recranet](https://www.recranet.com) account from Claude, Cursor, or any MCP client. It reads the accommodations, units, availability, rates, reservations and guest records of your organization. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://recranet.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://recranet.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http recranet https://recranet.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=recranet&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frecranet.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "recranet": {
      "url": "https://recranet.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Recranet credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/recranet/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Recranet organization ID** (the number in your Recranet Booking address) and your **Recranet API key** (ask Recranet support to issue one for this integration). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `recranet_list_accommodations` | read | List accommodations |
| `recranet_get_accommodation` | read | Get accommodation |
| `recranet_list_accommodation_units` | read | List accommodation units |
| `recranet_get_accommodation_unit` | read | Get accommodation unit |
| `recranet_get_unit_availability` | read | Get unit availability |
| `recranet_list_rate_specifications` | read | List rate specifications |
| `recranet_get_rate_dates` | read | Get rate dates |
| `recranet_list_reservations` | read | List reservations |
| `recranet_get_reservation` | read | Get reservation |
| `recranet_get_guest` | read | Get guest |
| `recranet_usage_status` | meta | Usage status (free-tier meter) |
| `recranet_request_feature` | meta | Request a missing feature |
| `recranet_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `recranet_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/recranet/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `recranet_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `recranet_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `recranet_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
