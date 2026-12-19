# MongoDB Atlas MCP by usefulapi

Use your [MongoDB Atlas](https://www.mongodb.com/atlas) account from Claude, Cursor, or any MCP client. It reads Atlas projects, clusters, database users, IP access entries and alerts, and it can add one IP address or CIDR block to a project's access list. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mongodb.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mongodb.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mongodb https://mongodb.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mongodb&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmongodb.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mongodb": {
      "url": "https://mongodb.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your MongoDB Atlas credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mongodb/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **service account client ID** and **service account client secret** (your Atlas organization's Service Accounts page). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mongodb_list_projects` | read | List projects |
| `mongodb_get_project` | read | Get project |
| `mongodb_list_clusters` | read | List clusters |
| `mongodb_get_cluster` | read | Get cluster |
| `mongodb_list_database_users` | read | List database users |
| `mongodb_list_ip_access_entries` | read | List IP access list |
| `mongodb_list_alerts` | read | List alerts |
| `mongodb_add_ip_access_entry` | **write** | Add IP access entry |
| `mongodb_usage_status` | meta | Usage status (free-tier meter) |
| `mongodb_request_feature` | meta | Request a missing feature |
| `mongodb_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mongodb_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mongodb/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mongodb_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mongodb_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mongodb_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
