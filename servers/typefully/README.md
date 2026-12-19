# Typefully MCP by usefulapi

Use your [Typefully](https://typefully.com) account from Claude, Cursor, or any MCP client. Read social sets, drafts, tags, the queue and comment threads, and create, edit or delete drafts, and create tags. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://typefully.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://typefully.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http typefully https://typefully.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=typefully&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftypefully.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "typefully": {
      "url": "https://typefully.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Typefully credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/typefully/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Typefully API key** (Settings → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `typefully_get_current_user` | read | Get current user |
| `typefully_list_social_sets` | read | List social sets |
| `typefully_get_social_set` | read | Get a social set |
| `typefully_resolve_linkedin_organization` | read | Resolve a LinkedIn organization |
| `typefully_list_drafts` | read | List drafts |
| `typefully_get_draft` | read | Get a draft |
| `typefully_list_comment_threads` | read | List comment threads on a draft |
| `typefully_list_tags` | read | List tags |
| `typefully_get_queue_schedule` | **write** | Get the queue schedule |
| `typefully_get_queue` | read | Get the queue |
| `typefully_get_media_status` | read | Get media status |
| `typefully_create_draft` | **write** | Create a draft |
| `typefully_update_draft` | **write** | Update a draft |
| `typefully_delete_draft` | **write** | Delete a draft |
| `typefully_create_tag` | **write** | Create a tag |
| `typefully_create_comment_thread` | **write** | Start a comment thread on a draft |
| `typefully_resolve_comment_thread` | **write** | Resolve a comment thread |
| `typefully_usage_status` | meta | Usage status (free-tier meter) |
| `typefully_request_feature` | meta | Request a missing feature |
| `typefully_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `typefully_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/typefully/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `typefully_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `typefully_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `typefully_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
