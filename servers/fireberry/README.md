# Fireberry MCP by usefulapi

Use your [Fireberry](https://www.fireberry.com) account from Claude, Cursor, or any MCP client. Read object types, fields, records and aggregates, and create or update CRM records. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://fireberry.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://fireberry.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http fireberry https://fireberry.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=fireberry&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffireberry.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "fireberry": {
      "url": "https://fireberry.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Fireberry credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/fireberry/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Fireberry API token (TokenID)** (Fireberry → Profile → Account Security → API Access Token). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `fireberry_list_object_types` | read | List object types |
| `fireberry_list_fields` | read | List fields of an object type |
| `fireberry_list_picklist_values` | read | List picklist values |
| `fireberry_query_records` | read | Query records |
| `fireberry_aggregate_records` | read | Aggregate records |
| `fireberry_create_record` | **write** | Create a record |
| `fireberry_update_record` | **write** | Update a record |
| `fireberry_usage_status` | meta | Usage status (free-tier meter) |
| `fireberry_request_feature` | meta | Request a missing feature |
| `fireberry_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `fireberry_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/fireberry/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `fireberry_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `fireberry_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `fireberry_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
