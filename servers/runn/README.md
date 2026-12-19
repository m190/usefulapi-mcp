# Runn MCP by usefulapi

Use your [Runn](https://www.runn.io) account from Claude, Cursor, or any MCP client. Read people, projects, clients, assignments and logged time, and create assignments or log time. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://runn.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://runn.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http runn https://runn.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=runn&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Frunn.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "runn": {
      "url": "https://runn.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Runn credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/runn/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Runn API token** (an account administrator creates it in Settings → API) and your **Runn region** (Default or US, as shown there). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `runn_get_me` | read | Get the Runn account |
| `runn_list_people` | read | List people |
| `runn_get_person` | read | Get a person |
| `runn_list_person_leave` | read | List a person's leave |
| `runn_list_projects` | read | List projects |
| `runn_get_project` | read | Get a project |
| `runn_list_clients` | read | List clients |
| `runn_list_phases` | read | List project phases |
| `runn_list_placeholders` | read | List placeholders |
| `runn_list_assignments` | read | List assignments |
| `runn_list_actuals` | read | List logged time |
| `runn_create_assignment` | **write** | Create an assignment |
| `runn_log_time` | **write** | Log time |
| `runn_usage_status` | meta | Usage status (free-tier meter) |
| `runn_request_feature` | meta | Request a missing feature |
| `runn_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `runn_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/runn/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `runn_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `runn_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `runn_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
