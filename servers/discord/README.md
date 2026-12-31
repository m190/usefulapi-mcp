# Discord MCP by usefulapi

Use your [Discord](https://discord.com) account from Claude, Cursor, or any MCP client. Read servers, channels, messages, pinned messages and public user profiles, and post a message as the bot. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://discord.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://discord.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http discord https://discord.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=discord&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdiscord.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "discord": {
      "url": "https://discord.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Discord credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/discord/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a Discord **bot token** (Developer Portal, your application, Bot). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `discord_get_bot_user` | read | Get the bot user |
| `discord_list_guilds` | read | List servers |
| `discord_get_guild` | read | Get a server |
| `discord_list_guild_channels` | read | List server channels |
| `discord_get_channel` | read | Get a channel |
| `discord_list_messages` | read | List messages |
| `discord_get_message` | read | Get a message |
| `discord_list_pinned_messages` | read | List pinned messages |
| `discord_get_user` | read | Get a user |
| `discord_send_message` | **write** | Send a message |
| `discord_edit_message` | **write** | Edit a bot message |
| `discord_add_reaction` | **write** | Add a reaction |
| `discord_list_active_threads` | read | List active threads |
| `discord_create_thread` | **write** | Create a thread |
| `discord_list_roles` | read | List server roles |
| `discord_add_role_to_member` | **write** | Add a role to a member |
| `discord_remove_role_from_member` | **write** | Remove a role from a member |
| `discord_list_guild_members` | read | List server members |
| `discord_get_guild_member` | read | Get a server member |
| `discord_search_guild_members` | read | Search server members |
| `discord_list_scheduled_events` | read | List scheduled events |
| `discord_get_scheduled_event` | read | Get a scheduled event |
| `discord_create_scheduled_event` | **write** | Create a scheduled event |
| `discord_create_text_channel` | **write** | Create a text channel |
| `discord_usage_status` | meta | Usage status (free-tier meter) |
| `discord_request_feature` | meta | Request a missing feature |
| `discord_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `discord_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/discord/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `discord_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `discord_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `discord_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
