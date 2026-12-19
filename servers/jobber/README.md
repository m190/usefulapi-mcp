# Jobber MCP by usefulapi

Use your [Jobber](https://www.getjobber.com) account from Claude, Cursor, or any MCP client. Read clients, quotes, jobs, visits and invoices, and create clients, requests and internal notes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://jobber.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://jobber.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http jobber https://jobber.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=jobber&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fjobber.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "jobber": {
      "url": "https://jobber.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you enter your own Jobber app's client ID and secret, then sign in with your Jobber account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/jobber/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Jobber app client ID** and **client secret**, from developer.getjobber.com (Apps → your app). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `jobber_get_account` | read | Get the Jobber account |
| `jobber_list_users` | read | List team members |
| `jobber_list_clients` | read | List clients |
| `jobber_get_client` | read | Get a client |
| `jobber_list_properties` | read | List properties |
| `jobber_list_requests` | read | List requests |
| `jobber_get_request` | read | Get a request |
| `jobber_list_quotes` | read | List quotes |
| `jobber_get_quote` | read | Get a quote |
| `jobber_list_jobs` | read | List jobs |
| `jobber_get_job` | read | Get a job |
| `jobber_list_visits` | read | List visits (schedule) |
| `jobber_list_invoices` | read | List invoices |
| `jobber_get_invoice` | read | Get an invoice |
| `jobber_list_products` | read | List products and services |
| `jobber_create_client` | **write** | Create a client |
| `jobber_create_request` | **write** | Create a request |
| `jobber_add_note` | **write** | Add a note |
| `jobber_usage_status` | meta | Usage status (free-tier meter) |
| `jobber_request_feature` | meta | Request a missing feature |
| `jobber_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `jobber_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/jobber/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `jobber_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `jobber_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `jobber_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
