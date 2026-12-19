# ThriveCart MCP by usefulapi

Use your [ThriveCart](https://thrivecart.com) account from Claude, Cursor, or any MCP client. Read products, offers, transactions and customers, and pause, resume or cancel subscriptions. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://thrivecart.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://thrivecart.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http thrivecart https://thrivecart.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=thrivecart&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fthrivecart.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "thrivecart": {
      "url": "https://thrivecart.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ThriveCart credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/thrivecart/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **ThriveCart API token** (Settings → API & webhooks → API tokens in ThriveCart). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `thrivecart_ping` | read | Check the account |
| `thrivecart_list_products` | read | List products |
| `thrivecart_get_product` | read | Get a product |
| `thrivecart_get_product_pricing` | read | Get product pricing options |
| `thrivecart_list_bumps` | read | List order bumps |
| `thrivecart_get_bump` | read | Get an order bump |
| `thrivecart_list_upsells` | read | List upsells |
| `thrivecart_list_downsells` | read | List downsells |
| `thrivecart_search_transactions` | read | Search transactions |
| `thrivecart_get_customer` | read | Get a customer |
| `thrivecart_list_affiliates` | read | Search affiliates |
| `thrivecart_get_affiliate` | read | Get an affiliate |
| `thrivecart_cancel_customer_subscription` | **write** | Cancel a subscription |
| `thrivecart_pause_subscription` | **write** | Pause a subscription |
| `thrivecart_resume_subscription` | **write** | Resume a subscription |
| `thrivecart_usage_status` | meta | Usage status (free-tier meter) |
| `thrivecart_request_feature` | meta | Request a missing feature |
| `thrivecart_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `thrivecart_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/thrivecart/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `thrivecart_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `thrivecart_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `thrivecart_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
