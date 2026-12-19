# KLARA MCP by usefulapi

Use your [KLARA](https://www.klara.ch) account from Claude, Cursor, or any MCP client. Read customers, invoices, journal bookings and current VAT rates, and get one invoice by its ID. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://klara-ch.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://klara-ch.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http klara-ch https://klara-ch.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=klara-ch&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fklara-ch.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "klara-ch": {
      "url": "https://klara-ch.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your KLARA credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/klara-ch/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **KLARA API key**, created under Users in KLARA with only the roles you need. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `klarach_list_customers` | read | List KLARA customers |
| `klarach_list_invoices` | read | List KLARA invoices |
| `klarach_get_invoice` | read | Get a KLARA invoice |
| `klarach_list_bookings` | read | List KLARA journal bookings |
| `klarach_list_current_vat_rates` | read | List current KLARA VAT rates |
| `klarach_usage_status` | meta | Usage status (free-tier meter) |
| `klarach_request_feature` | meta | Request a missing feature |
| `klarach_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `klarach_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/klara-ch/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `klarach_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `klarach_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `klarach_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
