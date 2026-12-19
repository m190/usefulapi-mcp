# Sendbird MCP by usefulapi

Read and manage your Sendbird chat — users, channels, members, and messages — from Claude, Cursor, or any MCP client. Hosted, no local install — connect with your Sendbird App ID + API token.

**Live endpoint:** `https://sendbird.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/sendbird

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://sendbird.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http sendbird https://sendbird.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=sendbird&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsendbird.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "sendbird": {
      "url": "https://sendbird.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Sendbird credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/sendbird/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your Sendbird App ID and API token. It's validated, stored per-user, and scoped to you.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sendbird_list_users` | read | List users |
| `sendbird_get_user` | read | Get a user |
| `sendbird_list_group_channels` | read | List group channels |
| `sendbird_get_group_channel` | read | Get a group channel |
| `sendbird_list_group_channel_members` | read | List group channel members |
| `sendbird_list_group_channels_by_user` | read | List a user's group channels |
| `sendbird_list_open_channels` | read | List open channels |
| `sendbird_get_open_channel` | read | Get an open channel |
| `sendbird_list_messages` | read | List messages |
| `sendbird_request` | read | Raw GET request |
| `sendbird_send_message` | **write** | Send a message |
| `sendbird_create_user` | **write** | Create a user |
| `sendbird_update_user` | **write** | Update a user |
| `sendbird_create_group_channel` | **write** | Create a group channel |
| `sendbird_usage_status` | meta | Usage status (free-tier meter) |
| `sendbird_request_feature` | meta | Request a missing feature |
| `sendbird_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sendbird_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/sendbird/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sendbird_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sendbird_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sendbird_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
