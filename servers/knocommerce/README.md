# KnoCommerce MCP by usefulapi

Use your [KnoCommerce](https://www.knocommerce.com) account from Claude, Cursor, or any MCP client. Read surveys, survey responses and attribution analytics, and manage response webhooks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://knocommerce.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://knocommerce.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http knocommerce https://knocommerce.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=knocommerce&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fknocommerce.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "knocommerce": {
      "url": "https://knocommerce.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your KnoCommerce credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/knocommerce/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **KnoCommerce client ID** and **client secret**, created under **Settings → API Access** in KnoCommerce. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `knocommerce_list_surveys` | read | List surveys |
| `knocommerce_list_responses` | read | List survey responses |
| `knocommerce_count_responses` | read | Count survey responses |
| `knocommerce_get_attribution` | read | Get attribution analytics |
| `knocommerce_list_benchmark_questions` | read | List benchmark questions |
| `knocommerce_list_webhooks` | read | List webhooks |
| `knocommerce_create_webhook` | **write** | Create a webhook |
| `knocommerce_delete_webhook` | **write** | Delete a webhook |
| `knocommerce_usage_status` | meta | Usage status (free-tier meter) |
| `knocommerce_request_feature` | meta | Request a missing feature |
| `knocommerce_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `knocommerce_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/knocommerce/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `knocommerce_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `knocommerce_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `knocommerce_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
