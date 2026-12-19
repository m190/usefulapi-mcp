# Donorbox MCP by usefulapi

Use your [Donorbox](https://donorbox.org) account from Claude, Cursor, or any MCP client. It reads campaigns, donations, donors, recurring plans, events, event tickets and ticket purchases, and it changes no data. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://donorbox.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://donorbox.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http donorbox https://donorbox.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=donorbox&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdonorbox.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "donorbox": {
      "url": "https://donorbox.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Donorbox credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/donorbox/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Donorbox login email** (the organization login email) and your **Donorbox API key** (Account → API & Zapier Integration; the API is a paid add-on). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `donorbox_list_campaigns` | read | List campaigns |
| `donorbox_list_donations` | read | List donations |
| `donorbox_list_donors` | read | List donors |
| `donorbox_list_plans` | read | List recurring plans |
| `donorbox_list_events` | read | List events |
| `donorbox_list_tickets` | read | List event tickets |
| `donorbox_list_event_purchases` | read | List event purchases |
| `donorbox_usage_status` | meta | Usage status (free-tier meter) |
| `donorbox_request_feature` | meta | Request a missing feature |
| `donorbox_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `donorbox_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/donorbox/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `donorbox_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `donorbox_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `donorbox_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
