# Tixly MCP by usefulapi

Use your [Tixly](https://www.tixly.com) account from Claude, Cursor, or any MCP client. It can read events, customer records, tickets and sales from the Tixly CRM API. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://tixly.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://tixly.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http tixly https://tixly.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=tixly&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftixly.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "tixly": {
      "url": "https://tixly.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Tixly credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/tixly/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Tixly country** and **CRM API key** (choose the country for your account; Tixly Support can assist with creating API keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `tixly_list_events` | read | List events |
| `tixly_get_event` | read | Get an event |
| `tixly_list_customers` | read | List customers |
| `tixly_search_customers` | read | Search customers |
| `tixly_get_customer` | read | Get a customer |
| `tixly_list_sales` | read | List sales |
| `tixly_get_customer_tickets` | read | Get a customer's tickets |
| `tixly_event_capacity_report` | read | Event capacity report |
| `tixly_usage_status` | meta | Usage status (free-tier meter) |
| `tixly_request_feature` | meta | Request a missing feature |
| `tixly_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `tixly_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/tixly/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `tixly_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `tixly_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `tixly_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
