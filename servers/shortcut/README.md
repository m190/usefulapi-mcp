# Shortcut MCP by usefulapi

Use your [Shortcut](https://www.shortcut.com) account from Claude, Cursor, or any MCP client. It searches stories, reads stories, epics, iterations and comments, and it creates and updates stories and adds comments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://shortcut.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://shortcut.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http shortcut https://shortcut.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=shortcut&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fshortcut.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "shortcut": {
      "url": "https://shortcut.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Shortcut credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/shortcut/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Shortcut API token** (create one in Shortcut under **Settings → API Tokens**). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `shortcut_get_current_member` | read | Get current member |
| `shortcut_list_members` | read | List members |
| `shortcut_list_projects` | read | List projects |
| `shortcut_list_workflows` | read | List workflows |
| `shortcut_list_iterations` | read | List iterations |
| `shortcut_list_labels` | read | List labels |
| `shortcut_list_epics` | read | List epics |
| `shortcut_get_epic` | read | Get epic |
| `shortcut_get_story` | read | Get story |
| `shortcut_list_story_comments` | read | List story comments |
| `shortcut_search_stories` | read | Search stories |
| `shortcut_query_stories` | read | Query stories by filters |
| `shortcut_create_story` | **write** | Create story |
| `shortcut_update_story` | **write** | Update story |
| `shortcut_create_story_comment` | **write** | Add story comment |
| `shortcut_usage_status` | meta | Usage status (free-tier meter) |
| `shortcut_request_feature` | meta | Request a missing feature |
| `shortcut_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `shortcut_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/shortcut/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `shortcut_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `shortcut_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `shortcut_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
