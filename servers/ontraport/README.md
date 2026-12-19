# Ontraport MCP by usefulapi

Use your [Ontraport](https://ontraport.com) account from Claude, Cursor, or any MCP client. Read and search contacts and other objects, and create, update and tag records. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://ontraport.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://ontraport.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http ontraport https://ontraport.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=ontraport&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fontraport.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "ontraport": {
      "url": "https://ontraport.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Ontraport credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/ontraport/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **App ID** and an **API key** (Ontraport → Administration → Ontraport API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `ontraport_list_objects` | read | List records of an object |
| `ontraport_get_object` | read | Get one record |
| `ontraport_find_object_by_email` | read | Find a record by email |
| `ontraport_list_objects_with_tag` | read | List records with a tag |
| `ontraport_count_objects` | read | Count records |
| `ontraport_get_object_meta` | read | Get object fields |
| `ontraport_create_or_update_object` | **write** | Create or update a record |
| `ontraport_update_object` | **write** | Update one record |
| `ontraport_tag_object` | **write** | Add tags to one record |
| `ontraport_untag_object` | **write** | Remove tags from one record |
| `ontraport_usage_status` | meta | Usage status (free-tier meter) |
| `ontraport_request_feature` | meta | Request a missing feature |
| `ontraport_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `ontraport_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/ontraport/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `ontraport_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `ontraport_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `ontraport_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
