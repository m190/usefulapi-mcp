# Salesmate MCP by usefulapi

Use your [Salesmate](https://www.salesmate.com) account from Claude, Cursor, or any MCP client. It reads contacts, companies, deals, notes and users, and it creates contacts and adds notes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://salesmate.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://salesmate.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http salesmate https://salesmate.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=salesmate&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsalesmate.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "salesmate": {
      "url": "https://salesmate.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Salesmate credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/salesmate/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Salesmate link name** (the first part of yourname.salesmate.io) and your personal **Access Key** (My Account → Access Key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `salesmate_list_active_users` | read | List active users |
| `salesmate_get_module_id` | read | Get module id |
| `salesmate_get_contact` | read | Get a contact |
| `salesmate_search_contacts` | read | Search contacts |
| `salesmate_get_company` | read | Get a company |
| `salesmate_search_companies` | read | Search companies |
| `salesmate_get_deal` | read | Get a deal |
| `salesmate_search_deals` | read | Search deals |
| `salesmate_get_activity` | read | Get an activity |
| `salesmate_list_notes` | read | List notes |
| `salesmate_get_custom_record` | read | Get a custom module record |
| `salesmate_create_contact` | **write** | Create a contact |
| `salesmate_add_note` | **write** | Add a note |
| `salesmate_usage_status` | meta | Usage status (free-tier meter) |
| `salesmate_request_feature` | meta | Request a missing feature |
| `salesmate_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `salesmate_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/salesmate/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `salesmate_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `salesmate_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `salesmate_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
