# Checkbox Ukraine MCP by usefulapi

Use your [Checkbox Ukraine](https://checkbox.ua) account from Claude, Cursor, or any MCP client. Read cashier and shift status, fiscal receipts, registers, and reports. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://checkbox-ua.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://checkbox-ua.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http checkbox-ua https://checkbox-ua.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=checkbox-ua&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcheckbox-ua.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "checkbox-ua": {
      "url": "https://checkbox-ua.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Checkbox Ukraine credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/checkbox-ua/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **cash-register license key** and **cashier PIN code** (from your Checkbox account; the customer account must authorize UsefulAPI as an integration or representative). The server validates them and stores the returned bearer token per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `checkboxua_get_cashier_profile` | read | Get cashier profile |
| `checkboxua_get_current_shift` | read | Get current shift |
| `checkboxua_list_cash_registers` | read | List cash registers |
| `checkboxua_list_shifts` | read | List shifts |
| `checkboxua_list_receipts` | read | List fiscal receipts |
| `checkboxua_list_reports` | read | List fiscal reports |
| `checkboxua_usage_status` | meta | Usage status (free-tier meter) |
| `checkboxua_request_feature` | meta | Request a missing feature |
| `checkboxua_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `checkboxua_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/checkbox-ua/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `checkboxua_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `checkboxua_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `checkboxua_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
