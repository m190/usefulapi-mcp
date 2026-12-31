# Atlassian Confluence MCP by usefulapi

Use your [Atlassian Confluence](https://www.atlassian.com/software/confluence) account from Claude, Cursor, or any MCP client. Search and read spaces, pages, comments and attachments, and create or update pages and add comments. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://confluence.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://confluence.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http confluence https://confluence.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=confluence&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fconfluence.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "confluence": {
      "url": "https://confluence.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your Atlassian Confluence account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/confluence/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to Atlassian and approve access to a Confluence site. The server stores the grant per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `confluence_get_current_user` | read | Get current user |
| `confluence_list_spaces` | read | List spaces |
| `confluence_get_space` | read | Get space |
| `confluence_list_pages` | read | List pages |
| `confluence_get_page` | read | Get page |
| `confluence_get_page_versions` | read | List page versions |
| `confluence_list_page_comments` | read | List page comments |
| `confluence_list_page_inline_comments` | read | List inline comments |
| `confluence_list_page_attachments` | read | List page attachments |
| `confluence_search_content` | read | Search content |
| `confluence_create_page` | **write** | Create page |
| `confluence_update_page` | **write** | Update page |
| `confluence_add_comment` | **write** | Add comment |
| `confluence_list_page_labels` | read | List page labels |
| `confluence_add_page_labels` | **write** | Add page labels |
| `confluence_list_child_pages` | read | List child pages |
| `confluence_list_page_descendants` | read | List page descendants |
| `confluence_list_blog_posts` | read | List blog posts |
| `confluence_get_blog_post` | read | Get blog post |
| `confluence_create_blog_post` | **write** | Create blog post |
| `confluence_list_blog_post_attachments` | read | List blog post attachments |
| `confluence_list_tasks` | read | List tasks |
| `confluence_get_page_restrictions` | read | Get page restrictions |
| `confluence_add_inline_comment` | **write** | Add inline comment |
| `confluence_copy_page` | **write** | Copy page |
| `confluence_usage_status` | meta | Usage status (free-tier meter) |
| `confluence_request_feature` | meta | Request a missing feature |
| `confluence_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `confluence_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/confluence/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `confluence_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `confluence_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `confluence_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
