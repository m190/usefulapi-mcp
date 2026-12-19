# Simplesat MCP by usefulapi

Use your [Simplesat](https://simplesat.io) account from Claude, Cursor, or any MCP client. Read surveys, responses, answers and customers, and create or update customers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://simplesat.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://simplesat.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http simplesat https://simplesat.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=simplesat&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsimplesat.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "simplesat": {
      "url": "https://simplesat.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Simplesat credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/simplesat/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Simplesat API key**, created under Settings → API keys with the scopes the tools need (at least read surveys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `simplesat_list_surveys` | read | List surveys |
| `simplesat_list_questions` | read | List questions |
| `simplesat_search_responses` | read | Search responses |
| `simplesat_get_response` | read | Get response |
| `simplesat_search_answers` | read | Search answers |
| `simplesat_get_answer` | read | Get answer |
| `simplesat_list_customers` | read | List customers |
| `simplesat_get_customer` | read | Get customer |
| `simplesat_upsert_customer` | **write** | Create or update customer |
| `simplesat_get_team_member` | read | Get team member |
| `simplesat_usage_status` | meta | Usage status (free-tier meter) |
| `simplesat_request_feature` | meta | Request a missing feature |
| `simplesat_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `simplesat_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/simplesat/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `simplesat_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `simplesat_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `simplesat_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
