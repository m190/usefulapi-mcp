# Alveno MCP by usefulapi

Use your [Alveno](https://www.alveno.cz) account from Claude, Cursor, or any MCP client. Reads employees, records, operations and headcount, and disables or enables one employee. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://alveno.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://alveno.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http alveno https://alveno.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=alveno&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Falveno.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "alveno": {
      "url": "https://alveno.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Alveno credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/alveno/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Alveno instance ID** (shown in Alveno HR → Settings → Instance), your **region** (Czech Republic or Slovakia) and an **access token** from the instance administrator (Alveno HR → Settings → Instance → Alveno HR system API; a read-only token works for the read tools, the disable and enable tools need a full-access token). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `alveno_status` | read | Instance status |
| `alveno_get_employee_fields` | read | Employee fields |
| `alveno_list_employees` | read | List employees |
| `alveno_get_employee` | read | Get employee |
| `alveno_disable_employee` | **write** | Disable employee |
| `alveno_enable_employee` | **write** | Enable employee |
| `alveno_list_record_definitions` | read | List record definitions |
| `alveno_get_record_definition` | read | Get record definition |
| `alveno_list_definition_records` | read | List records of a type |
| `alveno_list_employee_records` | read | List records of an employee |
| `alveno_get_record` | read | Get record |
| `alveno_list_operations` | read | List operations |
| `alveno_headcount_report` | read | Headcount report |
| `alveno_usage_status` | meta | Usage status (free-tier meter) |
| `alveno_request_feature` | meta | Request a missing feature |
| `alveno_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `alveno_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/alveno/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `alveno_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `alveno_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `alveno_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
