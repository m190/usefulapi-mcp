# ShopVOX MCP by usefulapi

Use your [ShopVOX](https://shopvox.com) account from Claude, Cursor, or any MCP client. Read quotes, invoices, sales leads and the pipeline, and write companies, contacts, sales leads and notes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://shopvox.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://shopvox.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http shopvox https://shopvox.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=shopvox&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fshopvox.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "shopvox": {
      "url": "https://shopvox.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ShopVOX credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/shopvox/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **ShopVOX AuthToken** and **AccountID**, found in shopVOX under your profile's API credentials. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `shopvox_verify_connection` | read | Verify connection |
| `shopvox_list_companies` | read | List companies |
| `shopvox_get_company` | read | Get a company |
| `shopvox_create_company` | **write** | Create a company |
| `shopvox_update_company` | **write** | Update a company |
| `shopvox_list_contacts` | read | List contacts |
| `shopvox_get_contact` | read | Get a contact |
| `shopvox_create_contact` | **write** | Create a contact |
| `shopvox_update_contact` | **write** | Update a contact |
| `shopvox_list_quotes` | read | List quotes |
| `shopvox_get_quote` | read | Get a quote |
| `shopvox_list_sales_orders` | read | List sales orders |
| `shopvox_get_sales_order` | read | Get a sales order |
| `shopvox_list_invoices` | read | List invoices |
| `shopvox_get_invoice` | read | Get an invoice |
| `shopvox_list_payments` | read | List payments |
| `shopvox_list_sales_leads` | read | List sales leads |
| `shopvox_get_sales_lead` | read | Get a sales lead |
| `shopvox_get_pipeline_board` | read | Get the pipeline board |
| `shopvox_create_sales_lead` | **write** | Create a sales lead |
| `shopvox_update_sales_lead` | **write** | Update a sales lead |
| `shopvox_list_notes` | read | List notes |
| `shopvox_create_note` | **write** | Create a note |
| `shopvox_usage_status` | meta | Usage status (free-tier meter) |
| `shopvox_request_feature` | meta | Request a missing feature |
| `shopvox_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `shopvox_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/shopvox/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `shopvox_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `shopvox_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `shopvox_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
