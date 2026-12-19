# Productboard MCP by usefulapi

Use your [Productboard](https://productboard.com) account from Claude, Cursor, or any MCP client. Read features, notes, teams and members, create text notes, and update entities. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://productboard.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://productboard.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http productboard https://productboard.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=productboard&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fproductboard.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "productboard": {
      "url": "https://productboard.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Productboard credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/productboard/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Productboard API token** (in Productboard: **Settings → Integrations → Public APIs → Access Token**). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `productboard_list_entities` | read | List entities |
| `productboard_get_entity` | read | Get an entity |
| `productboard_get_entity_configuration` | read | Get entity filters and fields |
| `productboard_list_entity_relationships` | read | List an entity's relationships |
| `productboard_list_notes` | read | List notes |
| `productboard_get_note` | read | Get a note |
| `productboard_create_note` | **write** | Create a text note |
| `productboard_update_entity` | **write** | Update an entity |
| `productboard_list_members` | read | List members |
| `productboard_get_member` | read | Get a member |
| `productboard_list_teams` | read | List teams |
| `productboard_list_team_members` | read | List a team's members |
| `productboard_get_team` | read | Get a team |
| `productboard_feature_status_report` | read | Feature status report |
| `productboard_usage_status` | meta | Usage status (free-tier meter) |
| `productboard_request_feature` | meta | Request a missing feature |
| `productboard_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `productboard_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/productboard/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `productboard_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `productboard_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `productboard_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
