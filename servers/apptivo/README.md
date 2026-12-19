# Apptivo MCP by usefulapi

Use your [Apptivo](https://www.apptivo.com) account from Claude, Cursor, or any MCP client. Search and read customers, contacts, leads and opportunities, and create or update records or delete a customer. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://apptivo.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://apptivo.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http apptivo https://apptivo.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=apptivo&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapptivo.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "apptivo": {
      "url": "https://apptivo.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Apptivo credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/apptivo/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Apptivo API key** and **access key** (Business Settings → API Access). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `apptivo_get_config` | read | Get app configuration |
| `apptivo_list_customers` | read | List customers |
| `apptivo_search_customers` | read | Search customers by text |
| `apptivo_search_records` | read | Search records by fields |
| `apptivo_find_leads_by_email` | read | Find leads by email |
| `apptivo_create_record` | **write** | Create a record |
| `apptivo_update_record` | **write** | Update a record |
| `apptivo_delete_customer` | **write** | Delete a customer |
| `apptivo_usage_status` | meta | Usage status (free-tier meter) |
| `apptivo_request_feature` | meta | Request a missing feature |
| `apptivo_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `apptivo_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/apptivo/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `apptivo_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `apptivo_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `apptivo_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
