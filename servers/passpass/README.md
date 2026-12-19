# PassPass MCP by usefulapi

Use your [PassPass](https://passpass.be) account from Claude, Cursor, or any MCP client. It reads events, orders, attendees and per-event analytics for the organizations one API key can reach, and it cannot change data. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://passpass.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://passpass.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http passpass https://passpass.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=passpass&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpasspass.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "passpass": {
      "url": "https://passpass.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your PassPass credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/passpass/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **PassPass API key** (it starts with `pk_live_`). Find it in PassPass under **organization Developer Settings**. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `passpass_get_me` | read | Get API key details |
| `passpass_list_organizations` | read | List organizations |
| `passpass_get_organization` | read | Get an organization |
| `passpass_list_events` | read | List events |
| `passpass_get_event` | read | Get an event |
| `passpass_list_orders` | read | List orders |
| `passpass_get_order` | read | Get an order |
| `passpass_list_event_attendees` | read | List attendees of an event |
| `passpass_list_order_attendees` | read | List attendees of an order |
| `passpass_get_event_kpis` | read | Get event KPIs |
| `passpass_get_event_timeline` | read | Get event sales timeline |
| `passpass_get_event_ticket_mix` | read | Get event ticket mix |
| `passpass_get_event_sources` | read | Get event traffic sources |
| `passpass_get_event_funnel` | read | Get event conversion funnel |
| `passpass_get_event_segments` | read | Get event buyer segments |
| `passpass_get_event_geo` | read | Get event visitor locations |
| `passpass_usage_status` | meta | Usage status (free-tier meter) |
| `passpass_request_feature` | meta | Request a missing feature |
| `passpass_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `passpass_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/passpass/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `passpass_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `passpass_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `passpass_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
