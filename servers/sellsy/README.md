# Sellsy MCP by usefulapi

**Live endpoint:** `https://sellsy.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/sellsy

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sellsy.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sellsy https://sellsy.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sellsy&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsellsy.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sellsy": {
      "url": "https://sellsy.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Sellsy credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sellsy/

<!-- connect:end (generated above, edit below) -->

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sellsy_get_estimate_pdf` | read | Read a quote PDF |
| `sellsy_create_draft_estimate` | **write** | Preview or create a draft quote |
| `sellsy_update_draft_estimate` | **write** | Preview or edit a draft quote |
| `sellsy_estimate_operation_status` | read | Check draft quote operation |
| `sellsy_get_estimate_pdf_link` | read | Get a quote PDF link |
| `sellsy_list_estimate_files` | read | List quote attachments |
| `sellsy_import_items` | **write** | Preview or import catalog items |
| `sellsy_item_import_status` | read | Check a catalog import |
| `sellsy_search` | read | Search across Sellsy |
| `sellsy_list_companies` | read | List companies |
| `sellsy_search_companies` | read | Search companies |
| `sellsy_get_company` | read | Get a company |
| `sellsy_list_company_contacts` | read | List a company's contacts |
| `sellsy_list_individuals` | read | List individuals |
| `sellsy_search_individuals` | read | Search individuals |
| `sellsy_get_individual` | read | Get an individual |
| `sellsy_list_contacts` | read | List contacts |
| `sellsy_search_contacts` | read | Search contacts |
| `sellsy_get_contact` | read | Get a contact |
| `sellsy_list_opportunities` | read | List opportunities |
| `sellsy_search_opportunities` | read | Search opportunities |
| `sellsy_get_opportunity` | read | Get an opportunity |
| `sellsy_list_opportunity_pipelines` | read | List opportunity pipelines |
| `sellsy_list_pipeline_steps` | read | List the steps of a pipeline |
| `sellsy_list_estimates` | read | List estimates |
| `sellsy_search_estimates` | read | Search estimates |
| `sellsy_get_estimate` | read | Get an estimate |
| `sellsy_list_invoices` | read | List invoices |
| `sellsy_search_invoices` | read | Search invoices |
| `sellsy_get_invoice` | read | Get an invoice |
| `sellsy_list_invoice_payments` | read | List an invoice's payments |
| `sellsy_list_orders` | read | List orders |
| `sellsy_search_orders` | read | Search orders |
| `sellsy_get_order` | read | Get an order |
| `sellsy_list_credit_notes` | read | List credit notes |
| `sellsy_get_credit_note` | read | Get a credit note |
| `sellsy_list_items` | read | List items |
| `sellsy_search_items` | read | Search items |
| `sellsy_get_item` | read | Get an item |
| `sellsy_search_payments` | read | Search payments |
| `sellsy_list_tasks` | read | List tasks |
| `sellsy_search_tasks` | read | Search tasks |
| `sellsy_get_task` | read | Get a task |
| `sellsy_list_task_labels` | read | List task labels |
| `sellsy_search_comments` | read | Search comments (notes) |
| `sellsy_list_staffs` | read | List staff members |
| `sellsy_create_company` | **write** | Create a company |
| `sellsy_create_individual` | **write** | Create an individual |
| `sellsy_create_contact` | **write** | Create a contact |
| `sellsy_create_opportunity` | **write** | Create an opportunity |
| `sellsy_move_opportunity` | **write** | Move an opportunity to another step |
| `sellsy_create_comment` | **write** | Add a comment (note) |
| `sellsy_create_task` | **write** | Create a task |
| `sellsy_usage_status` | meta | Usage status (free-tier meter) |
| `sellsy_request_feature` | meta | Request a missing feature |
| `sellsy_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sellsy_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per account) | 10,000 tool calls / month |
| **Pro+** (per account) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sellsy/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sellsy_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sellsy_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sellsy_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License
