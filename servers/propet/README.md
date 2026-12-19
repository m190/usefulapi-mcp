# ProPet MCP by usefulapi

Use your [ProPet](https://propetware.com) account from Claude, Cursor, or any MCP client. Read bookings, kennels, customers, pets and orders, and create or update customers and pets, and add notes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://propet.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://propet.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http propet https://propet.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=propet&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpropet.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "propet": {
      "url": "https://propet.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ProPet credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/propet/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **ProPet API key** (ProPet account portal, then API keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `propet_list_accounts` | read | List accounts |
| `propet_get_account` | read | Get account |
| `propet_list_customers` | read | List customers |
| `propet_get_customer` | read | Get customer |
| `propet_list_pets` | read | List pets of a customer |
| `propet_get_pet` | read | Get pet |
| `propet_list_bookings` | read | List bookings |
| `propet_list_orders` | read | List orders |
| `propet_get_order` | read | Get order |
| `propet_list_kennels` | read | List kennels |
| `propet_list_customer_notes` | read | List customer notes |
| `propet_list_pet_vaccinations` | read | List pet vaccinations |
| `propet_create_customer` | **write** | Create customer |
| `propet_update_customer` | **write** | Update customer |
| `propet_create_pet` | **write** | Create pet |
| `propet_update_pet` | **write** | Update pet |
| `propet_create_customer_note` | **write** | Add customer note |
| `propet_usage_status` | meta | Usage status (free-tier meter) |
| `propet_request_feature` | meta | Request a missing feature |
| `propet_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `propet_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/propet/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `propet_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `propet_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `propet_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
