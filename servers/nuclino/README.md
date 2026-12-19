# Nuclino MCP by usefulapi

Use your [Nuclino](https://www.nuclino.com) account from Claude, Cursor, or any MCP client. It reads teams, workspaces and items, and it can create, update and move items to the trash. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://nuclino.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://nuclino.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http nuclino https://nuclino.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=nuclino&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fnuclino.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "nuclino": {
      "url": "https://nuclino.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Nuclino credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/nuclino/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Nuclino API key** from Nuclino under profile settings, in API keys. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `nuclino_list_teams` | read | List teams |
| `nuclino_get_team` | read | Get a team |
| `nuclino_list_workspaces` | read | List workspaces |
| `nuclino_get_workspace` | read | Get a workspace |
| `nuclino_list_workspace_items` | read | List items in a workspace |
| `nuclino_list_team_items` | read | List items in a team |
| `nuclino_get_item` | read | Get an item |
| `nuclino_list_item_versions` | read | List item versions |
| `nuclino_create_item_in_workspace` | **write** | Create an item in a workspace |
| `nuclino_create_item_in_collection` | **write** | Create an item in a collection |
| `nuclino_update_item` | **write** | Update an item |
| `nuclino_delete_item` | **write** | Move an item to trash |
| `nuclino_usage_status` | meta | Usage status (free-tier meter) |
| `nuclino_request_feature` | meta | Request a missing feature |
| `nuclino_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `nuclino_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/nuclino/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `nuclino_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `nuclino_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `nuclino_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
