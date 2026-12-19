# Slite MCP by usefulapi

Use your [Slite](https://slite.com) account from Claude, Cursor, or any MCP client. It searches and reads notes, asks questions about the workspace, and it can create or update notes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://slite.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://slite.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http slite https://slite.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=slite&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fslite.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "slite": {
      "url": "https://slite.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Slite credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/slite/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Slite personal API key** (Slite → Settings → API → Create a new key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `slite_me` | read | Get the signed-in user |
| `slite_search_notes` | read | Search notes |
| `slite_list_notes` | read | List notes |
| `slite_get_note` | read | Get a note |
| `slite_get_note_children` | read | List child notes |
| `slite_ask` | read | Ask a question |
| `slite_get_thread` | read | Read an ask thread |
| `slite_search_users` | read | Search users |
| `slite_get_user` | read | Get a user |
| `slite_search_groups` | read | Search groups |
| `slite_get_group` | read | Get a group |
| `slite_create_note` | **write** | Create a note |
| `slite_update_note` | **write** | Update a note |
| `slite_usage_status` | meta | Usage status (free-tier meter) |
| `slite_request_feature` | meta | Request a missing feature |
| `slite_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `slite_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/slite/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `slite_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `slite_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `slite_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
