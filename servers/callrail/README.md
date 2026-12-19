# CallRail MCP by usefulapi

Use your [CallRail](https://www.callrail.com) account from Claude, Cursor, or any MCP client. It reads calls, trackers, companies, tags and users, and can update a call or create a tag. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://callrail.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://callrail.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http callrail https://callrail.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=callrail&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcallrail.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "callrail": {
      "url": "https://callrail.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your CallRail credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/callrail/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **CallRail API key** (CallRail → Settings → API) and an optional **account id** (the ACC… or numeric id; leave it blank if your key sees one account). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `callrail_list_accounts` | read | List accounts |
| `callrail_get_account` | read | Get account |
| `callrail_list_calls` | read | List calls |
| `callrail_get_call` | read | Get call |
| `callrail_get_call_recording` | read | Get call recording |
| `callrail_call_summary` | read | Call summary |
| `callrail_list_companies` | read | List companies |
| `callrail_list_trackers` | read | List trackers |
| `callrail_list_tags` | read | List tags |
| `callrail_list_users` | read | List users |
| `callrail_update_call` | **write** | Update call |
| `callrail_create_tag` | **write** | Create tag |
| `callrail_usage_status` | meta | Usage status (free-tier meter) |
| `callrail_request_feature` | meta | Request a missing feature |
| `callrail_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `callrail_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/callrail/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `callrail_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `callrail_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `callrail_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
