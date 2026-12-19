# Weaviate MCP by usefulapi

Use your [Weaviate](https://weaviate.io) account from Claude, Cursor, or any MCP client. Read the schema, search and count the objects of a cluster, and create, update or delete objects. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://weaviate.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://weaviate.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http weaviate https://weaviate.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=weaviate&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fweaviate.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "weaviate": {
      "url": "https://weaviate.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Weaviate credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/weaviate/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Weaviate host name** (the public name of your cluster, for example my-cluster.weaviate.cloud) and a **Weaviate API key** created on that cluster that can read the schema. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `weaviate_get_meta` | read | Get server metadata |
| `weaviate_list_collections` | read | List collections |
| `weaviate_get_collection` | read | Get a collection |
| `weaviate_list_tenants` | read | List tenants |
| `weaviate_get_nodes` | read | Get cluster nodes |
| `weaviate_list_objects` | read | List objects |
| `weaviate_get_object` | read | Get an object |
| `weaviate_graphql_query` | read | Run a GraphQL query (deprecated) |
| `weaviate_search` | read | Search a collection |
| `weaviate_aggregate` | read | Count objects |
| `weaviate_create_object` | **write** | Create an object |
| `weaviate_update_object` | **write** | Update an object |
| `weaviate_delete_object` | **write** | Delete an object |
| `weaviate_usage_status` | meta | Usage status (free-tier meter) |
| `weaviate_request_feature` | meta | Request a missing feature |
| `weaviate_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `weaviate_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/weaviate/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `weaviate_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `weaviate_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `weaviate_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
