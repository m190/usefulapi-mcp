# Wodify MCP by usefulapi

Use your [Wodify](https://www.wodify.com) account from Claude, Cursor, or any MCP client. It reads clients, leads, classes, programs, memberships, invoices, locations and staff, and it can create a lead and add tags to a client. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://wodify.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://wodify.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http wodify https://wodify.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=wodify&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fwodify.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "wodify": {
      "url": "https://wodify.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Wodify credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/wodify/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Wodify API key** (Wodify Core → Automations → Integrations → API & MCP → Add API Key; only admin users can create one, and API access needs the Accelerate or Ultimate plan). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `wodify_list_clients` | read | List clients |
| `wodify_search_clients` | read | Search clients |
| `wodify_get_client` | read | Get a client |
| `wodify_list_client_reservations` | read | List a client's class reservations |
| `wodify_add_client_tags` | **write** | Add tags to a client |
| `wodify_list_leads` | read | List leads |
| `wodify_search_leads` | read | Search leads |
| `wodify_get_lead` | read | Get a lead |
| `wodify_create_lead` | **write** | Create a lead |
| `wodify_list_classes` | read | List classes |
| `wodify_search_classes` | read | Search classes |
| `wodify_get_class` | read | Get a class |
| `wodify_list_programs` | read | List programs |
| `wodify_list_memberships` | read | List memberships |
| `wodify_search_memberships` | read | Search memberships |
| `wodify_get_membership` | read | Get a membership |
| `wodify_list_invoices` | read | List invoices |
| `wodify_search_invoices` | read | Search invoices |
| `wodify_get_invoice` | read | Get an invoice |
| `wodify_list_locations` | read | List locations |
| `wodify_list_employees` | read | List employees |
| `wodify_usage_status` | meta | Usage status (free-tier meter) |
| `wodify_request_feature` | meta | Request a missing feature |
| `wodify_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `wodify_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/wodify/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `wodify_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `wodify_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `wodify_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
