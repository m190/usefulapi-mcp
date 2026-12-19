# Hiver MCP by usefulapi

Use your [Hiver](https://hiverhq.com) account from Claude, Cursor, or any MCP client. Read shared inboxes and conversations, change the status or tags of conversations, and save reply drafts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://hiver.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hiver.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hiver https://hiver.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hiver&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhiver.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hiver": {
      "url": "https://hiver.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Hiver credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hiver/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Hiver API key** (admin panel → Developer settings → Create app). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hiver_list_inboxes` | read | List inboxes |
| `hiver_get_inbox` | read | Get an inbox |
| `hiver_list_inbox_users` | read | List inbox members |
| `hiver_search_inbox_users` | read | Find an inbox member by email |
| `hiver_list_inbox_tags` | read | List inbox tags |
| `hiver_search_inbox_tags` | read | Find an inbox tag by name |
| `hiver_list_conversations` | read | List conversations |
| `hiver_get_conversation` | read | Get a conversation |
| `hiver_create_tag` | **write** | Create an inbox tag |
| `hiver_add_note` | **write** | Add an internal note |
| `hiver_update_conversation` | **write** | Update a conversation |
| `hiver_create_shared_draft` | **write** | Save a reply draft |
| `hiver_usage_status` | meta | Usage status (free-tier meter) |
| `hiver_request_feature` | meta | Request a missing feature |
| `hiver_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hiver_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hiver/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hiver_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hiver_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hiver_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
