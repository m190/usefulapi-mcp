# Costlocker MCP by usefulapi

Use your [Costlocker](https://www.costlocker.com) account from Claude, Cursor, or any MCP client. Reads projects, time entries, people, clients, costs and activities. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://costlocker.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://costlocker.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http costlocker https://costlocker.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=costlocker&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcostlocker.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "costlocker": {
      "url": "https://costlocker.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Costlocker credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/costlocker/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Costlocker personal API token** (Settings → API → Generate Token in Costlocker). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `costlocker_get_current_person` | read | Get the current user |
| `costlocker_list_projects` | read | List projects |
| `costlocker_get_project` | read | Get a project |
| `costlocker_list_time_entries` | read | List time entries |
| `costlocker_list_people` | read | List people |
| `costlocker_list_clients` | read | List clients |
| `costlocker_get_client` | read | Get a client |
| `costlocker_list_costs` | read | List costs |
| `costlocker_list_activities` | read | List activities |
| `costlocker_usage_status` | meta | Usage status (free-tier meter) |
| `costlocker_request_feature` | meta | Request a missing feature |
| `costlocker_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `costlocker_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/costlocker/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `costlocker_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `costlocker_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `costlocker_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
