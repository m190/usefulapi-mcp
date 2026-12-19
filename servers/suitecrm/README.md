# SuiteCRM MCP by usefulapi

Use your [SuiteCRM](https://suitecrm.com) account from Claude, Cursor, or any MCP client. Read modules and records of your SuiteCRM 8 instance, and create, update or link records. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://suitecrm.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://suitecrm.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http suitecrm https://suitecrm.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=suitecrm&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsuitecrm.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "suitecrm": {
      "url": "https://suitecrm.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your SuiteCRM credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/suitecrm/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **SuiteCRM instance URL** (the public https site root, no sub-folder), **OAuth2 client id** and **OAuth2 client secret** (created in Admin → OAuth2 Clients and Tokens). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `suitecrm_current_user` | read | Get the current user |
| `suitecrm_list_modules` | read | List modules |
| `suitecrm_list_module_fields` | read | List module fields |
| `suitecrm_list_records` | read | List records |
| `suitecrm_get_record` | read | Get a record |
| `suitecrm_list_related_records` | read | List related records |
| `suitecrm_create_record` | **write** | Create a record |
| `suitecrm_update_record` | **write** | Update a record |
| `suitecrm_link_records` | **write** | Link two records |
| `suitecrm_usage_status` | meta | Usage status (free-tier meter) |
| `suitecrm_request_feature` | meta | Request a missing feature |
| `suitecrm_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `suitecrm_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/suitecrm/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `suitecrm_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `suitecrm_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `suitecrm_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
