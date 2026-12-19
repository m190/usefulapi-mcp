# Coassemble MCP by usefulapi

Use your [Coassemble](https://coassemble.com) account from Claude, Cursor, or any MCP client. Read courses, collections, learner progress and usage, and create course view links for one learner. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://coassemble.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://coassemble.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http coassemble https://coassemble.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=coassemble&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcoassemble.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "coassemble": {
      "url": "https://coassemble.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Coassemble credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/coassemble/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Coassemble workspace API key** (Developer → API keys, shaped `COASSEMBLE:<workspaceId>:<secret>`). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `coassemble_list_courses` | read | List courses |
| `coassemble_get_course` | read | Get course |
| `coassemble_list_collections` | read | List collections |
| `coassemble_get_collection` | read | Get collection |
| `coassemble_list_clients` | read | List clients |
| `coassemble_get_client` | read | Get client |
| `coassemble_list_users` | read | List users |
| `coassemble_get_user` | read | Get user |
| `coassemble_list_trackings` | read | List course tracking |
| `coassemble_get_tracking` | read | Get tracking record |
| `coassemble_get_user_trackings` | read | Get learner activity |
| `coassemble_list_translations` | read | List translations |
| `coassemble_list_themes` | read | List themes |
| `coassemble_list_webhooks` | read | List webhooks |
| `coassemble_get_usage_allowances` | read | Get usage allowances |
| `coassemble_get_setup_status` | read | Get setup status |
| `coassemble_create_course_view_link` | **write** | Create course view link |
| `coassemble_usage_status` | meta | Usage status (free-tier meter) |
| `coassemble_request_feature` | meta | Request a missing feature |
| `coassemble_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `coassemble_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/coassemble/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `coassemble_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `coassemble_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `coassemble_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
