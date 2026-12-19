# Shopware MCP by usefulapi

Use your [Shopware](https://www.shopware.com) account from Claude, Cursor, or any MCP client. Search and read the entities of your shop, such as orders, products and customers, in read-only mode. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://shopware.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://shopware.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http shopware https://shopware.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=shopware&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fshopware.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "shopware": {
      "url": "https://shopware.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Shopware credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/shopware/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **shop domain**, and the **Access key ID** and **Secret access key** of an integration set to Administrator (Settings → System → Integrations in your shop admin). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `shopware_list_entities` | read | List Shopware entities |
| `shopware_search_entities` | read | Search Shopware entities |
| `shopware_get_entity` | read | Get a Shopware entity |
| `shopware_list_recent_orders` | read | List recent orders |
| `shopware_usage_status` | meta | Usage status (free-tier meter) |
| `shopware_request_feature` | meta | Request a missing feature |
| `shopware_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `shopware_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/shopware/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `shopware_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `shopware_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `shopware_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
