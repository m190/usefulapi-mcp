# Avanti MCP by usefulapi

Use your [Avanti](https://www.avanti.ca) account from Claude, Cursor, or any MCP client. Read-only access to employee records, pay statements, pay codes, locations, job statuses and Reporter reports. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://avanti.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://avanti.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http avanti https://avanti.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=avanti&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Favanti.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "avanti": {
      "url": "https://avanti.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Avanti credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/avanti/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Avanti Self-Service Portal address**, an **API client ID** and **API client secret** (your Avanti administrator creates them under System Configuration → API Settings → Generate Client), the **Avanti company database name** (the CompanyName value from the Companies export, not the display name), and the **Avanti API user name** and **Avanti API user password** of an Avanti user with Employee Access and view access to each endpoint used. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `avanti_get_employee_info` | read | Get employee info |
| `avanti_get_personal_info` | read | Get personal info |
| `avanti_get_job_info` | read | Get job info |
| `avanti_list_employee_positions` | read | List employee positions |
| `avanti_list_pay_statements` | read | List pay statements |
| `avanti_get_pay_statement` | read | Get pay statement |
| `avanti_list_pay_codes` | read | List pay codes |
| `avanti_list_locations` | read | List locations |
| `avanti_list_job_statuses` | read | List job statuses |
| `avanti_get_report` | read | Get Reporter report |
| `avanti_usage_status` | meta | Usage status (free-tier meter) |
| `avanti_request_feature` | meta | Request a missing feature |
| `avanti_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `avanti_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/avanti/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `avanti_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `avanti_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `avanti_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
