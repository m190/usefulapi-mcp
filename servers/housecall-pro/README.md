# Housecall Pro MCP by usefulapi

Use [Housecall Pro](https://www.housecallpro.com) from Claude, Cursor, or any MCP client — read customers, jobs, estimates, invoices and employees, and create customers, jobs, estimates and leads, and schedule or dispatch jobs.
Hosted, no local install: connect with your own Housecall Pro credentials.

**Live endpoint:** `https://housecall-pro.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/housecall-pro

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://housecall-pro.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http housecall-pro https://housecall-pro.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=housecall-pro&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhousecall-pro.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "housecall-pro": {
      "url": "https://housecall-pro.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Housecall Pro credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/housecall-pro/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Housecall Pro API key** (My Apps → API Key Management; MAX plan).
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `housecall_get_company` | read | Get the company |
| `housecall_list_customers` | read | List customers |
| `housecall_get_customer` | read | Get one customer |
| `housecall_list_jobs` | read | List jobs |
| `housecall_get_job` | read | Get one job |
| `housecall_list_job_line_items` | read | List a job's line items |
| `housecall_list_job_input_materials` | read | List a job's input materials |
| `housecall_list_job_invoices` | read | List a job's invoices |
| `housecall_list_invoices` | read | List invoices |
| `housecall_list_estimates` | read | List estimates |
| `housecall_get_estimate` | read | Get one estimate |
| `housecall_list_employees` | read | List employees |
| `housecall_list_leads` | read | List leads |
| `housecall_get_lead` | read | Get one lead |
| `housecall_list_job_types` | read | List job types |
| `housecall_revenue_report` | read | Revenue and estimate report |
| `housecall_invoice_report` | read | Invoice aging and weekly invoice report |
| `housecall_list_tags` | read | List tags |
| `housecall_list_price_book_services` | read | List price book services |
| `housecall_list_job_appointments` | read | List a job's appointments |
| `housecall_get_schedule_windows` | read | Get schedule windows |
| `housecall_list_booking_windows` | read | List booking windows |
| `housecall_list_price_book_material_categories` | read | List price book material categories |
| `housecall_list_price_book_materials` | read | List price book materials |
| `housecall_list_estimate_option_line_items` | read | List an estimate option's line items |
| `housecall_list_lead_sources` | read | List lead sources |
| `housecall_list_customer_addresses` | read | List a customer's addresses |
| `housecall_list_checklists` | read | List checklists of jobs or estimates |
| `housecall_list_events` | read | List calendar events |
| `housecall_get_event` | read | Get one calendar event |
| `housecall_list_routes` | read | List routes for one day |
| `housecall_list_service_zones` | read | List service zones |
| `housecall_list_pipeline_statuses` | read | List pipeline statuses |
| `housecall_list_price_forms` | read | List price book price forms |
| `housecall_create_customer` | **write** | Create a customer |
| `housecall_update_customer` | **write** | Update a customer |
| `housecall_create_customer_address` | **write** | Add an address to a customer |
| `housecall_create_job` | **write** | Create a job |
| `housecall_update_job_schedule` | **write** | Reschedule a job |
| `housecall_dispatch_job` | **write** | Dispatch a job to employees |
| `housecall_add_job_note` | **write** | Add a note to a job |
| `housecall_add_job_line_item` | **write** | Add a line item to a job |
| `housecall_add_job_input_material` | **write** | Add an input material to a job |
| `housecall_update_job_input_material` | **write** | Change an input material of a job |
| `housecall_add_job_appointment` | **write** | Add an appointment to a job |
| `housecall_create_estimate` | **write** | Create an estimate |
| `housecall_create_lead` | **write** | Create a lead |
| `housecall_add_job_tag` | **write** | Add a tag to a job |
| `housecall_update_job_line_item` | **write** | Change a line item of a job |
| `housecall_update_job_appointment` | **write** | Change an appointment of a job |
| `housecall_add_estimate_option` | **write** | Add an option to an estimate |
| `housecall_schedule_estimate_option` | **write** | Schedule an estimate option |
| `housecall_create_price_book_material` | **write** | Create a price book material |
| `housecall_update_price_book_material` | **write** | Change a price book material |
| `housecall_create_tag` | **write** | Create a tag |
| `housecall_create_job_type` | **write** | Create a job type |
| `housecall_usage_status` | meta | Usage status (free-tier meter) |
| `housecall_request_feature` | meta | Request a missing feature |
| `housecall_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `housecall_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/housecall-pro/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `housecall_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `housecall_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `housecall_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Housecall Pro.
