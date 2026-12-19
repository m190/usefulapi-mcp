# Dropbox MCP by usefulapi

Use your [Dropbox](https://www.dropbox.com) account from Claude, Cursor, or any MCP client. Read and search your files and folders, check storage and share links, and create, copy or move items without deleting anything. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://dropbox.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://dropbox.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http dropbox https://dropbox.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=dropbox&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdropbox.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "dropbox": {
      "url": "https://dropbox.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Dropbox account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/dropbox/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to Dropbox and approve access. The server stores the access per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `dropbox_get_account` | read | Get account |
| `dropbox_get_space_usage` | read | Get space usage |
| `dropbox_list_folder` | read | List folder |
| `dropbox_list_folder_continue` | read | Continue listing folder |
| `dropbox_get_metadata` | read | Get file or folder metadata |
| `dropbox_search` | read | Search files |
| `dropbox_list_revisions` | read | List file revisions |
| `dropbox_get_temporary_link` | read | Get temporary download link |
| `dropbox_download_text` | read | Read text file |
| `dropbox_list_shared_links` | read | List shared links |
| `dropbox_create_folder` | **write** | Create folder |
| `dropbox_copy_item` | **write** | Copy file or folder |
| `dropbox_move_item` | **write** | Move or rename file or folder |
| `dropbox_usage_status` | meta | Usage status (free-tier meter) |
| `dropbox_request_feature` | meta | Request a missing feature |
| `dropbox_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `dropbox_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/dropbox/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `dropbox_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `dropbox_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `dropbox_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
