# Clean Smarts MCP by usefulapi

Use your [Clean Smarts](https://www.cleansmarts.com) account from Claude, Cursor, or any MCP client. Read locations, shifts, hours, issues, inspections and supply requests, and make single-record changes such as assignments and time entries. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://clean-smarts.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://clean-smarts.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http clean-smarts https://clean-smarts.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=clean-smarts&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fclean-smarts.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "clean-smarts": {
      "url": "https://clean-smarts.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Clean Smarts credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/clean-smarts/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **service account key** (Clean Smarts, Company Settings, Security, Service Accounts; service accounts need the Expert plan). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `cleansmarts_get_services` | read | List services |
| `cleansmarts_list_locations` | read | List locations |
| `cleansmarts_get_location` | read | Get a location |
| `cleansmarts_get_location_contracts` | read | Get contracts of a location |
| `cleansmarts_list_users` | read | List users |
| `cleansmarts_get_user` | read | Get a user |
| `cleansmarts_create_user` | **write** | Create a user |
| `cleansmarts_list_jobs` | read | List jobs |
| `cleansmarts_create_job` | **write** | Create a job |
| `cleansmarts_list_shifts` | read | List shifts |
| `cleansmarts_get_shift` | read | Get a shift |
| `cleansmarts_list_assignments` | read | List assignments |
| `cleansmarts_create_assignment` | **write** | Create an assignment |
| `cleansmarts_remove_assignment` | **write** | Remove a user from a shift |
| `cleansmarts_list_hours_worked` | read | List hours worked |
| `cleansmarts_get_pay_period_hours` | read | Get pay period hours |
| `cleansmarts_get_budget_to_actual` | read | Get budget-to-actual hours |
| `cleansmarts_get_check_in` | read | Get a check-in |
| `cleansmarts_create_time_entry` | **write** | Create a time entry |
| `cleansmarts_update_check_in` | **write** | Update a check-in |
| `cleansmarts_remove_check_in` | **write** | Remove a check-in |
| `cleansmarts_list_issues` | read | List issues |
| `cleansmarts_get_issue` | read | Get an issue |
| `cleansmarts_update_issue` | **write** | Update an issue status |
| `cleansmarts_list_completed_inspections` | read | List completed inspections |
| `cleansmarts_get_inspection` | read | Get an inspection |
| `cleansmarts_get_location_supplies` | read | Get supplies of a location |
| `cleansmarts_list_supply_requests` | read | List supply requests |
| `cleansmarts_get_supply_request` | read | Get a supply request |
| `cleansmarts_update_supply_request` | **write** | Update a supply request |
| `cleansmarts_list_checklists` | read | List checklists |
| `cleansmarts_create_checklist` | **write** | Create a checklist |
| `cleansmarts_list_messages` | read | List messages of a location |
| `cleansmarts_create_location` | **write** | Create a location |
| `cleansmarts_update_location` | **write** | Update a location |
| `cleansmarts_usage_status` | meta | Usage status (free-tier meter) |
| `cleansmarts_request_feature` | meta | Request a missing feature |
| `cleansmarts_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `cleansmarts_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/clean-smarts/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `cleansmarts_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `cleansmarts_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `cleansmarts_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
