# clockin MCP by usefulapi

Use your [clockin](https://www.clockin.de/) account from Claude, Cursor, or any MCP client. Read employees, customers, absences, projects and work days, and create absences and time events. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://clockin.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://clockin.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http clockin https://clockin.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=clockin&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fclockin.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "clockin": {
      "url": "https://clockin.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your clockin credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/clockin/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **clockin API token** (a company admin creates it in clockin under **Einstellungen → Schnittstellen → clockin API**; the two create tools need a token with write permission). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `clockin_list_employees` | read | List employees |
| `clockin_get_employee` | read | Get an employee |
| `clockin_search_employees` | read | Search employees by last name |
| `clockin_list_customers` | read | List customers |
| `clockin_get_customer` | read | Get a customer |
| `clockin_list_absences` | read | List absences |
| `clockin_search_absences` | read | Search absences |
| `clockin_get_absence` | read | Get an absence |
| `clockin_list_projects` | read | List projects |
| `clockin_get_project` | read | Get a project |
| `clockin_search_workdays` | read | Search workdays |
| `clockin_create_absence` | **write** | Create an absence |
| `clockin_create_event` | **write** | Create a time event |
| `clockin_usage_status` | meta | Usage status (free-tier meter) |
| `clockin_request_feature` | meta | Request a missing feature |
| `clockin_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `clockin_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/clockin/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `clockin_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `clockin_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `clockin_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
