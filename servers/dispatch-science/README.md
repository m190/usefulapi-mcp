# Dispatch Science MCP by usefulapi

Use your [Dispatch Science](https://www.dispatchscience.com) account from Claude, Cursor, or any MCP client. Search and track orders, read routes and price quotes, and create, update, hold or confirm one order at a time. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://dispatch-science.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://dispatch-science.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http dispatch-science https://dispatch-science.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=dispatch-science&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdispatch-science.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "dispatch-science": {
      "url": "https://dispatch-science.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Dispatch Science credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/dispatch-science/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **account name** (the first part of your web address, such as `acme` for acme.dsapp.io), and an **API username** and **API password** for an API user with API access enabled. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `dispatchscience_list_service_levels` | read | List service levels |
| `dispatchscience_list_parcel_types` | read | List parcel types |
| `dispatchscience_list_hold_exception_codes` | read | List hold exception codes |
| `dispatchscience_list_workflows` | read | List account workflows |
| `dispatchscience_list_order_userfields` | read | List order user fields |
| `dispatchscience_get_order` | read | Get an order |
| `dispatchscience_get_order_status` | read | Get an order status |
| `dispatchscience_find_order` | read | Find an order by id or reference |
| `dispatchscience_search_orders` | read | Search orders |
| `dispatchscience_get_orders_items` | read | Get items of several orders |
| `dispatchscience_get_order_items` | read | Get items of an order |
| `dispatchscience_get_tracked_items_log` | read | Get the tracked items log |
| `dispatchscience_get_order_userfields` | read | Get order user fields |
| `dispatchscience_get_order_item_userfields` | read | Get order item user fields |
| `dispatchscience_get_quote` | read | Get a price quote |
| `dispatchscience_search_order_templates` | read | Search order templates |
| `dispatchscience_list_containers` | read | List route containers |
| `dispatchscience_list_routes` | read | List routes in a container |
| `dispatchscience_get_route` | read | Get a route |
| `dispatchscience_create_order` | **write** | Create an order |
| `dispatchscience_create_order_from_template` | **write** | Create an order from a template |
| `dispatchscience_update_order` | **write** | Update an order |
| `dispatchscience_hold_order` | **write** | Put an order on hold |
| `dispatchscience_confirm_draft_order` | **write** | Confirm a draft order |
| `dispatchscience_add_order_items` | **write** | Add items to an order |
| `dispatchscience_update_order_items` | **write** | Update items of an order |
| `dispatchscience_update_order_userfields` | **write** | Set order user fields |
| `dispatchscience_usage_status` | meta | Usage status (free-tier meter) |
| `dispatchscience_request_feature` | meta | Request a missing feature |
| `dispatchscience_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `dispatchscience_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/dispatch-science/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `dispatchscience_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `dispatchscience_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `dispatchscience_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
