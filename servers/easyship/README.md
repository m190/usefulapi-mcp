# Easyship MCP by usefulapi

Use your [Easyship](https://www.easyship.com) account from Claude, Cursor, or any MCP client. It compares courier rates, lists shipments, tracking and pickups, and validates and saves addresses, but it does not buy labels. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://easyship.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://easyship.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http easyship https://easyship.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=easyship&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Feasyship.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "easyship": {
      "url": "https://easyship.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Easyship credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/easyship/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Easyship API access token**. Create it in Easyship under **APIs & Webhooks → Create API Connection**; production tokens start with `prod_`, sandbox tokens with `sand_`. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `easyship_get_account` | read | Get account |
| `easyship_get_credit` | read | Get credit balance |
| `easyship_list_addresses` | read | List addresses |
| `easyship_validate_address` | read | Validate address |
| `easyship_create_address` | **write** | Create address |
| `easyship_list_courier_services` | read | List courier services |
| `easyship_request_rates` | read | Request shipping rates |
| `easyship_list_shipments` | read | List shipments |
| `easyship_get_shipment` | read | Get shipment |
| `easyship_list_trackings` | read | List tracking updates |
| `easyship_list_pickups` | read | List pickups |
| `easyship_list_stores` | read | List stores |
| `easyship_list_transactions` | read | List transaction records |
| `easyship_usage_status` | meta | Usage status (free-tier meter) |
| `easyship_request_feature` | meta | Request a missing feature |
| `easyship_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `easyship_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/easyship/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `easyship_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `easyship_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `easyship_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
