# Snowflake MCP by usefulapi

Use your [Snowflake](https://www.snowflake.com) account from Claude, Cursor, or any MCP client. Browse databases, schemas, tables and warehouses, describe tables, and run SQL statements with the privileges of your role. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://snowflake.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://snowflake.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http snowflake https://snowflake.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=snowflake&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsnowflake.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "snowflake": {
      "url": "https://snowflake.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Snowflake credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/snowflake/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Snowflake account identifier** (orgname-accountname from your Snowflake URL) and a **programmatic access token** (created in Snowsight), with an optional **default warehouse** and **role**. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `snowflake_list_databases` | read | List databases |
| `snowflake_list_schemas` | read | List schemas |
| `snowflake_list_tables` | read | List tables |
| `snowflake_describe_table` | read | Describe a table |
| `snowflake_list_warehouses` | read | List warehouses |
| `snowflake_run_sql` | **write** | Run a SQL statement |
| `snowflake_get_statement` | read | Get a statement result |
| `snowflake_usage_status` | meta | Usage status (free-tier meter) |
| `snowflake_request_feature` | meta | Request a missing feature |
| `snowflake_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `snowflake_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/snowflake/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `snowflake_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `snowflake_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `snowflake_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
