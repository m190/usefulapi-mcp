# Basecamp MCP by usefulapi

Use your [Basecamp](https://basecamp.com) account from Claude, Cursor, or any MCP client. It reads projects, to-do lists, to-dos, comments, people and your assignments, and it creates or completes to-dos and adds comments when you ask. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://basecamp.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://basecamp.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http basecamp https://basecamp.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=basecamp&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fbasecamp.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "basecamp": {
      "url": "https://basecamp.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Basecamp account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/basecamp/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to Basecamp and approve access. The server stores the token per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `basecamp_list_projects` | read | List projects |
| `basecamp_get_project` | read | Get a project |
| `basecamp_list_todolists` | read | List to-do lists in a project |
| `basecamp_get_todolist` | read | Get a to-do list |
| `basecamp_list_todos` | read | List to-dos in a to-do list |
| `basecamp_get_todo` | read | Get a to-do |
| `basecamp_list_comments` | read | List comments on a recording |
| `basecamp_search` | read | Search Basecamp |
| `basecamp_list_people` | read | List people |
| `basecamp_get_my_profile` | read | Get my profile |
| `basecamp_list_my_assignments` | read | List my assignments |
| `basecamp_create_todo` | **write** | Create a to-do |
| `basecamp_complete_todo` | **write** | Complete a to-do |
| `basecamp_uncomplete_todo` | **write** | Reopen a to-do |
| `basecamp_create_comment` | **write** | Add a comment |
| `basecamp_usage_status` | meta | Usage status (free-tier meter) |
| `basecamp_request_feature` | meta | Request a missing feature |
| `basecamp_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `basecamp_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/basecamp/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `basecamp_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `basecamp_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `basecamp_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
