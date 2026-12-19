# Zoko MCP by usefulapi

Use your [Zoko](https://zoko.io) account from Claude, Cursor, or any MCP client. It reads customers, tags, properties, agents, teams, templates and message history. It sends WhatsApp messages. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://zoko.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://zoko.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http zoko https://zoko.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=zoko&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fzoko.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "zoko": {
      "url": "https://zoko.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Zoko credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/zoko/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Zoko API key** (the apikey in the Zoko Dashboard). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `zoko_list_customers` | read | List customers |
| `zoko_get_customer` | read | Get customer |
| `zoko_list_customer_tags` | read | List customer tags |
| `zoko_list_customer_properties` | read | List customer properties |
| `zoko_create_customer_property` | **write** | Create customer property |
| `zoko_list_agents` | read | List agents |
| `zoko_list_teams` | read | List teams |
| `zoko_list_message_templates` | read | List message templates |
| `zoko_get_message` | read | Get message |
| `zoko_get_message_history` | read | Get message delivery history |
| `zoko_send_message` | **write** | Send WhatsApp message |
| `zoko_usage_status` | meta | Usage status (free-tier meter) |
| `zoko_request_feature` | meta | Request a missing feature |
| `zoko_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `zoko_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/zoko/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `zoko_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `zoko_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `zoko_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
