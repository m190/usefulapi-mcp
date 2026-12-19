# Autumn MCP by usefulapi

Read your Autumn customers, features, plans, balances and invoices — and create customers, track usage or attach plans — from Claude, Cursor, or any MCP client. Hosted, no local install — connect with your Autumn API key.

**Live endpoint:** `https://autumn.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/autumn

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://autumn.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http autumn https://autumn.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=autumn&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fautumn.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "autumn": {
      "url": "https://autumn.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Autumn credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/autumn/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your Autumn API key. It's validated, stored per-user, and scoped to you.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `autumn_get_customer` | read | Get a customer |
| `autumn_list_customers` | read | List customers |
| `autumn_check` | read | Check feature access / balance |
| `autumn_list_invoices` | read | List invoices |
| `autumn_get_entity` | read | Get an entity |
| `autumn_list_entities` | read | List entities |
| `autumn_list_features` | read | List features |
| `autumn_get_feature` | read | Get a feature |
| `autumn_list_plans` | read | List plans |
| `autumn_get_plan` | read | Get a plan |
| `autumn_preview_attach` | read | Preview attaching a plan |
| `autumn_request` | read | Raw read request |
| `autumn_get_or_create_customer` | **write** | Get or create a customer |
| `autumn_update_customer` | **write** | Update a customer |
| `autumn_track_usage` | **write** | Track usage |
| `autumn_attach_plan` | **write** | Attach a plan |
| `autumn_create_entity` | **write** | Create an entity |
| `autumn_open_customer_portal` | **write** | Open customer billing portal |
| `autumn_usage_status` | meta | Usage status (free-tier meter) |
| `autumn_request_feature` | meta | Request a missing feature |
| `autumn_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `autumn_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/autumn/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `autumn_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `autumn_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `autumn_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
