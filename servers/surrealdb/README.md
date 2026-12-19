# SurrealDB MCP by usefulapi

Use your [SurrealDB](https://surrealdb.com) account from Claude, Cursor, or any MCP client. It reads the server version, the schema and the records of your database, runs SurrealQL, and creates, updates or deletes records. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://surrealdb.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://surrealdb.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http surrealdb https://surrealdb.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=surrealdb&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsurrealdb.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "surrealdb": {
      "url": "https://surrealdb.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your SurrealDB credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/surrealdb/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **instance URL** (https, reachable from the internet), the **namespace** and **database** it uses, and a **database user** and **password** created with `DEFINE USER … ON DATABASE`. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `surrealdb_get_version` | read | Get SurrealDB version |
| `surrealdb_get_database_info` | read | Get database schema info |
| `surrealdb_list_records` | read | List records in a table |
| `surrealdb_get_record` | read | Get a record |
| `surrealdb_run_query` | **write** | Run a SurrealQL query |
| `surrealdb_create_record` | **write** | Create a record |
| `surrealdb_update_record` | **write** | Update fields of a record |
| `surrealdb_delete_record` | **write** | Delete a record |
| `surrealdb_usage_status` | meta | Usage status (free-tier meter) |
| `surrealdb_request_feature` | meta | Request a missing feature |
| `surrealdb_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `surrealdb_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/surrealdb/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `surrealdb_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `surrealdb_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `surrealdb_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
