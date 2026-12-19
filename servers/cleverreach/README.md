# CleverReach MCP by usefulapi

Use your [CleverReach](https://www.cleverreach.com) account from Claude, Cursor, or any MCP client. Read your recipient groups, receivers, mailings and reports, and create groups or blacklist addresses. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://cleverreach.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://cleverreach.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http cleverreach https://cleverreach.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=cleverreach&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcleverreach.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "cleverreach": {
      "url": "https://cleverreach.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you sign in with your CleverReach account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/cleverreach/

<!-- connect:end (generated above, edit below) -->

On first connect you sign in to CleverReach and approve access. The server stores the access per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `cleverreach_list_groups` | read | List recipient groups |
| `cleverreach_get_group` | read | Get recipient group |
| `cleverreach_get_group_stats` | read | Get group statistics |
| `cleverreach_create_group` | **write** | Create recipient group |
| `cleverreach_list_receivers` | read | List receivers in a group |
| `cleverreach_get_receiver` | read | Get receiver |
| `cleverreach_list_blacklist` | read | List blacklisted emails |
| `cleverreach_add_blacklist_entry` | **write** | Add blacklist entry |
| `cleverreach_list_attributes` | read | List attributes |
| `cleverreach_list_group_attributes` | read | List group attributes |
| `cleverreach_list_filters` | read | List segments (filters) |
| `cleverreach_count_segment_receivers` | read | Count receivers in a segment |
| `cleverreach_list_tags` | read | List tags |
| `cleverreach_list_forms` | read | List sign-up forms |
| `cleverreach_list_mailings` | read | List mailings |
| `cleverreach_get_mailing` | read | Get mailing |
| `cleverreach_list_reports` | read | List reports |
| `cleverreach_get_report` | read | Get report |
| `cleverreach_usage_status` | meta | Usage status (free-tier meter) |
| `cleverreach_request_feature` | meta | Request a missing feature |
| `cleverreach_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `cleverreach_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/cleverreach/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `cleverreach_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `cleverreach_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `cleverreach_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
