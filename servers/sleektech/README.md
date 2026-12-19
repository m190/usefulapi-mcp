# SleekTech MCP by usefulapi

Use your SleekTech account from Claude, Cursor, or any MCP client. Read properties, tenancies, landlords, maintenance jobs, certificates and owner statements, and add notes or save maintenance jobs. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://sleektech.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sleektech.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sleektech https://sleektech.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sleektech&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsleektech.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sleektech": {
      "url": "https://sleektech.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your SleekTech credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sleektech/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **SleekTech Open API key**, which an admin issues under Settings → Web → API Keys. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sleektech_list_properties` | read | List properties |
| `sleektech_list_tenancies` | read | List tenancies |
| `sleektech_get_property_tenancy` | read | Get the current tenancy of a property |
| `sleektech_list_tenancy_people` | read | List tenancy people |
| `sleektech_list_landlords` | read | List landlords |
| `sleektech_list_suppliers` | read | List suppliers |
| `sleektech_list_staff` | read | List staff |
| `sleektech_list_maintenance_jobs` | read | List maintenance jobs |
| `sleektech_get_maintenance_lookups` | read | Get maintenance lookups |
| `sleektech_save_maintenance_job` | **write** | Create or update a maintenance job |
| `sleektech_list_certificates` | read | List certificates |
| `sleektech_get_property_certificates` | read | Get the certificates of a property |
| `sleektech_list_certificate_types` | read | List certificate types |
| `sleektech_list_notes` | read | List notes |
| `sleektech_add_note` | **write** | Add a note, task or reminder |
| `sleektech_list_changes` | read | List changes since a position |
| `sleektech_list_statements` | read | List owner statements |
| `sleektech_list_tenant_invoices` | read | List tenant invoices |
| `sleektech_list_tenant_payments` | read | List tenant payments |
| `sleektech_list_supplier_invoices` | read | List supplier invoices |
| `sleektech_usage_status` | meta | Usage status (free-tier meter) |
| `sleektech_request_feature` | meta | Request a missing feature |
| `sleektech_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sleektech_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sleektech/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sleektech_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sleektech_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sleektech_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
