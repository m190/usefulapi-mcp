# Creatomate MCP by usefulapi

Use your [Creatomate](https://creatomate.com) account from Claude, Cursor, or any MCP client. It lists and edits templates, starts renders, checks render status and reads feeds. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://creatomate.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://creatomate.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http creatomate https://creatomate.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=creatomate&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcreatomate.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "creatomate": {
      "url": "https://creatomate.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Creatomate credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/creatomate/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Creatomate project API key** from Creatomate under Project Settings → API. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `creatomate_list_templates` | read | List templates |
| `creatomate_get_template` | read | Get a template |
| `creatomate_create_template` | **write** | Create a template |
| `creatomate_update_template` | **write** | Update a template |
| `creatomate_create_render` | **write** | Create a render |
| `creatomate_get_render` | read | Get a render |
| `creatomate_list_feeds` | read | List feeds |
| `creatomate_get_feed` | read | Get a feed |
| `creatomate_get_feed_sample` | read | Get feed sample rows |
| `creatomate_usage_status` | meta | Usage status (free-tier meter) |
| `creatomate_request_feature` | meta | Request a missing feature |
| `creatomate_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `creatomate_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/creatomate/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `creatomate_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `creatomate_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `creatomate_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
