# Loyverse MCP by usefulapi

Use [Loyverse](https://loyverse.com) from Claude, Cursor, or any MCP client — review receipts, shifts, items, inventory and customers, and update customers, categories, suppliers and stock levels.
Hosted, no local install: connect with your own Loyverse credentials.

**Live endpoint:** `https://loyverse.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/loyverse

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://loyverse.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http loyverse https://loyverse.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=loyverse&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Floyverse.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "loyverse": {
      "url": "https://loyverse.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Loyverse credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/loyverse/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Loyverse personal access token** (Back Office > Integrations > Access tokens).
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `loyverse_get_merchant` | read | Get the merchant |
| `loyverse_list_stores` | read | List stores |
| `loyverse_list_employees` | read | List employees |
| `loyverse_list_receipts` | read | List receipts |
| `loyverse_get_receipt` | read | Get one receipt |
| `loyverse_list_shifts` | read | List shifts |
| `loyverse_list_items` | read | List items |
| `loyverse_get_item` | read | Get one item |
| `loyverse_list_variants` | read | List item variants |
| `loyverse_list_categories` | read | List categories |
| `loyverse_list_inventory` | read | List inventory levels |
| `loyverse_list_customers` | read | List customers |
| `loyverse_get_customer` | read | Get one customer |
| `loyverse_list_payment_types` | read | List payment types |
| `loyverse_list_discounts` | read | List discounts |
| `loyverse_list_taxes` | read | List taxes |
| `loyverse_list_suppliers` | read | List suppliers |
| `loyverse_get_shift` | read | Get one shift |
| `loyverse_get_variant` | read | Get one item variant |
| `loyverse_get_tax` | read | Get one tax |
| `loyverse_list_modifiers` | read | List modifiers |
| `loyverse_get_modifier` | read | Get one modifier |
| `loyverse_upsert_customer` | **write** | Create or update a customer |
| `loyverse_upsert_item` | **write** | Create or update a catalog item |
| `loyverse_upsert_category` | **write** | Create or update a category |
| `loyverse_upsert_supplier` | **write** | Create or update a supplier |
| `loyverse_set_inventory_levels` | **write** | Set inventory levels |
| `loyverse_upsert_discount` | **write** | Create or update a discount |
| `loyverse_upsert_tax` | **write** | Create or update a tax |
| `loyverse_upsert_modifier` | **write** | Create or update a modifier |
| `loyverse_create_receipt` | **write** | Create a sales receipt |
| `loyverse_usage_status` | meta | Usage status (free-tier meter) |
| `loyverse_request_feature` | meta | Request a missing feature |
| `loyverse_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `loyverse_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/loyverse/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `loyverse_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `loyverse_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `loyverse_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Loyverse.
