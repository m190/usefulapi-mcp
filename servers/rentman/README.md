# Rentman MCP by usefulapi

Use your [Rentman](https://www.rentman.io) account from Claude, Cursor, or any MCP client. It reads projects, contacts, crew, equipment, stock, invoices and quotes, and it can create a contact or a project. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://rentman.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://rentman.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http rentman https://rentman.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=rentman&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frentman.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "rentman": {
      "url": "https://rentman.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Rentman credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/rentman/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Rentman API token** (create it in Rentman under Configuration → Integrations). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `rentman_list_projects` | read | List projects |
| `rentman_list_contacts` | read | List contacts |
| `rentman_list_contact_persons` | read | List contact persons |
| `rentman_list_crew` | read | List crew |
| `rentman_list_equipment` | read | List equipment |
| `rentman_list_serial_numbers` | read | List serial numbers |
| `rentman_list_stock_movements` | read | List stock movements |
| `rentman_list_project_equipment` | read | List project equipment |
| `rentman_list_project_crew` | read | List project crew |
| `rentman_list_appointments` | read | List appointments |
| `rentman_list_tasks` | read | List tasks |
| `rentman_list_time_registrations` | read | List time registrations |
| `rentman_list_project_costs` | read | List project costs |
| `rentman_list_payments` | read | List payments |
| `rentman_list_invoices` | read | List invoices |
| `rentman_list_quotes` | read | List quotes |
| `rentman_list_project_requests` | read | List project requests |
| `rentman_list_subrentals` | read | List subrentals |
| `rentman_list_project_statuses` | read | List project statuses |
| `rentman_get_project` | read | Get project |
| `rentman_get_contact` | read | Get contact |
| `rentman_get_crew` | read | Get crew member |
| `rentman_get_equipment` | read | Get equipment |
| `rentman_get_invoice` | read | Get invoice |
| `rentman_get_task` | read | Get task |
| `rentman_create_contact` | **write** | Create contact |
| `rentman_create_project` | **write** | Create project |
| `rentman_usage_status` | meta | Usage status (free-tier meter) |
| `rentman_request_feature` | meta | Request a missing feature |
| `rentman_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `rentman_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/rentman/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `rentman_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `rentman_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `rentman_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
