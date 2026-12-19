# Chili Piper MCP by usefulapi

Use your [Chili Piper](https://www.chilipiper.com) account from Claude, Cursor, or any MCP client. Read routers, routing logs, meetings, bookable slots, distributions and Chat AI logs; the server makes no changes to the account. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://chili-piper.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://chili-piper.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http chili-piper https://chili-piper.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=chili-piper&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fchili-piper.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "chili-piper": {
      "url": "https://chili-piper.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Chili Piper credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/chili-piper/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Chili Piper API key** (Chili Piper Command Center; an Admin creates it). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `chilipiper_get_tenant` | read | Get tenant info |
| `chilipiper_list_workspaces` | read | List workspaces |
| `chilipiper_list_workspace_users` | read | List workspace users |
| `chilipiper_find_users` | read | Find users |
| `chilipiper_get_user` | read | Get a user |
| `chilipiper_list_teams` | read | List teams |
| `chilipiper_list_concierge_routers` | read | List concierge routers |
| `chilipiper_get_concierge_router` | read | Get a concierge router |
| `chilipiper_get_concierge_logs` | read | Get concierge routing logs |
| `chilipiper_list_distro_routers` | read | List distro routers |
| `chilipiper_get_distro_router` | read | Get a distro router |
| `chilipiper_list_distro_logs` | read | List distro routing logs |
| `chilipiper_get_distro_log` | read | Get a distro routing trace |
| `chilipiper_list_handoff_routers` | read | List handoff routers |
| `chilipiper_get_handoff_router` | read | Get a handoff router |
| `chilipiper_list_rules` | read | List routing rules |
| `chilipiper_list_meetings` | read | List meetings |
| `chilipiper_get_meeting` | read | Get a meeting |
| `chilipiper_list_meeting_types` | read | List team meeting types |
| `chilipiper_get_meeting_type` | read | Get a team meeting type |
| `chilipiper_list_available_slots` | read | List available meeting slots |
| `chilipiper_list_round_robin_links` | read | List round-robin scheduling links |
| `chilipiper_list_distributions` | read | List distributions |
| `chilipiper_get_distribution_settings` | read | Get distribution fairness settings |
| `chilipiper_list_chat_logs` | read | List chat AI conversation logs |
| `chilipiper_get_chat_transcript` | read | Get a guest's chat transcript |
| `chilipiper_list_data_fields` | read | List data fields |
| `chilipiper_usage_status` | meta | Usage status (free-tier meter) |
| `chilipiper_request_feature` | meta | Request a missing feature |
| `chilipiper_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `chilipiper_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/chili-piper/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `chilipiper_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `chilipiper_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `chilipiper_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
