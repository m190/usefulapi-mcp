# EspoCRM MCP by usefulapi

Use your [EspoCRM](https://www.espocrm.com) account from Claude, Cursor, or any MCP client. It searches and reads records such as accounts, contacts, leads and opportunities, and it creates and updates records. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://espocrm.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://espocrm.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http espocrm https://espocrm.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=espocrm&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fespocrm.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "espocrm": {
      "url": "https://espocrm.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your EspoCRM credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/espocrm/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **EspoCRM address** (the https address you open EspoCRM at) and an **EspoCRM API key** (create it in EspoCRM under **Administration → API Users**). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `espocrm_get_current_user` | read | Get the connected API user |
| `espocrm_find_records` | read | Find records |
| `espocrm_get_record` | read | Get a record |
| `espocrm_list_related_records` | read | List related records |
| `espocrm_get_record_stream` | read | Get a record's stream |
| `espocrm_create_record` | **write** | Create a record |
| `espocrm_update_record` | **write** | Update a record |
| `espocrm_usage_status` | meta | Usage status (free-tier meter) |
| `espocrm_request_feature` | meta | Request a missing feature |
| `espocrm_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `espocrm_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/espocrm/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `espocrm_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `espocrm_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `espocrm_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
