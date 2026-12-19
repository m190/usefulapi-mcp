# Splynx MCP by usefulapi

Use your [Splynx](https://splynx.com) account from Claude, Cursor, or any MCP client. Read customers, services, invoices, payments, support tickets and online sessions, and add customer notes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://splynx.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://splynx.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http splynx https://splynx.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=splynx&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsplynx.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "splynx": {
      "url": "https://splynx.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Splynx credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/splynx/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Splynx address** (for example `isp.splynx.app`), and the **API key** and **API secret** created under Administration → API keys. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `splynx_list_customers` | read | List customers |
| `splynx_get_customer` | read | Get a customer |
| `splynx_get_customer_billing` | read | Get customer billing |
| `splynx_list_internet_services` | read | List internet services |
| `splynx_list_recurring_services` | read | List recurring services |
| `splynx_list_customer_notes` | read | List customer notes |
| `splynx_list_online_customers` | read | List online customers |
| `splynx_list_invoices` | read | List invoices |
| `splynx_get_invoice` | read | Get an invoice |
| `splynx_list_payments` | read | List payments |
| `splynx_list_tickets` | read | List support tickets |
| `splynx_get_ticket` | read | Get a support ticket |
| `splynx_list_routers` | read | List routers |
| `splynx_list_locations` | read | List locations |
| `splynx_list_partners` | read | List partners |
| `splynx_create_customer_note` | **write** | Add a customer note |
| `splynx_usage_status` | meta | Usage status (free-tier meter) |
| `splynx_request_feature` | meta | Request a missing feature |
| `splynx_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `splynx_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/splynx/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `splynx_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `splynx_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `splynx_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
