# Fireflies MCP by usefulapi

Use your [Fireflies](https://fireflies.ai) account from Claude, Cursor, or any MCP client. Read meeting transcripts, summaries, contacts and AskFred threads, and rename meetings. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://fireflies.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://fireflies.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http fireflies https://fireflies.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=fireflies&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffireflies.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "fireflies": {
      "url": "https://fireflies.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Fireflies credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/fireflies/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Fireflies API key** (Integrations → Fireflies API in your Fireflies account). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `fireflies_get_current_user` | read | Get the API key owner |
| `fireflies_list_users` | read | List team users |
| `fireflies_list_transcripts` | read | List transcripts |
| `fireflies_get_transcript` | read | Get a transcript |
| `fireflies_list_bites` | read | List bites |
| `fireflies_get_bite` | read | Get a bite |
| `fireflies_list_contacts` | read | List contacts |
| `fireflies_list_channels` | read | List channels |
| `fireflies_get_channel` | read | Get a channel |
| `fireflies_list_active_meetings` | read | List active meetings |
| `fireflies_get_analytics` | read | Get team meeting analytics |
| `fireflies_list_user_groups` | read | List user groups |
| `fireflies_list_askfred_threads` | read | List AskFred threads |
| `fireflies_get_askfred_thread` | read | Get an AskFred thread |
| `fireflies_get_live_action_items` | read | Get live action items |
| `fireflies_update_meeting_title` | **write** | Rename a meeting |
| `fireflies_usage_status` | meta | Usage status (free-tier meter) |
| `fireflies_request_feature` | meta | Request a missing feature |
| `fireflies_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `fireflies_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/fireflies/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `fireflies_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `fireflies_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `fireflies_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
