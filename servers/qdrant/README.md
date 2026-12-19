# Qdrant MCP by usefulapi

Use your [Qdrant](https://qdrant.tech) account from Claude, Cursor, or any MCP client. Read collections, points and payload values in one Qdrant Cloud cluster, search similar vectors, and create collections or write points. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://qdrant.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://qdrant.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http qdrant https://qdrant.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=qdrant&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fqdrant.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "qdrant": {
      "url": "https://qdrant.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Qdrant credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/qdrant/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Cluster URL** (on the Cluster Detail page) and a **Database API key** (in the cluster's API Keys section). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `qdrant_list_collections` | read | List collections |
| `qdrant_get_collection` | read | Get collection |
| `qdrant_collection_exists` | read | Check collection exists |
| `qdrant_get_points` | read | Get points by id |
| `qdrant_scroll_points` | read | Scroll points |
| `qdrant_count_points` | read | Count points |
| `qdrant_query_points` | read | Search similar points |
| `qdrant_facet_values` | read | Count payload values |
| `qdrant_create_collection` | **write** | Create collection |
| `qdrant_upsert_points` | **write** | Upsert points |
| `qdrant_set_payload` | **write** | Set payload |
| `qdrant_usage_status` | meta | Usage status (free-tier meter) |
| `qdrant_request_feature` | meta | Request a missing feature |
| `qdrant_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `qdrant_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/qdrant/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `qdrant_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `qdrant_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `qdrant_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
