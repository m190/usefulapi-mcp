# Refiner MCP by usefulapi

Use your [Refiner](https://refiner.io) account from Claude, Cursor, or any MCP client. Read surveys, responses, reports and contacts, and identify users, track events and tag survey responses. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://refiner.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://refiner.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http refiner https://refiner.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=refiner&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frefiner.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "refiner": {
      "url": "https://refiner.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Refiner credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/refiner/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Refiner API key** (Environment Settings → API Keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `refiner_get_environment` | read | Check the API key |
| `refiner_get_account` | read | Get account and plan usage |
| `refiner_list_forms` | read | List surveys |
| `refiner_list_responses` | read | List survey responses |
| `refiner_get_reporting` | read | Get survey reporting |
| `refiner_list_contacts` | read | List contacts |
| `refiner_get_contact` | read | Get a contact |
| `refiner_list_segments` | read | List segments |
| `refiner_identify_user` | **write** | Identify a user and set traits |
| `refiner_track_event` | **write** | Track a user event |
| `refiner_tag_response` | **write** | Tag a survey response |
| `refiner_usage_status` | meta | Usage status (free-tier meter) |
| `refiner_request_feature` | meta | Request a missing feature |
| `refiner_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `refiner_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/refiner/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `refiner_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `refiner_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `refiner_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
