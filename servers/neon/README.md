# Neon MCP by usefulapi

Use your [Neon](https://neon.tech) account from Claude, Cursor, or any MCP client. It reads projects, branches, databases, compute endpoints and usage, and it can create branches and start or suspend endpoints. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://neon.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://neon.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http neon https://neon.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=neon&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fneon.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "neon": {
      "url": "https://neon.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Neon credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/neon/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Neon API key** (Account settings → API keys in the Neon console). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `neon_list_projects` | read | List projects |
| `neon_get_project` | read | Get a project |
| `neon_list_branches` | read | List branches |
| `neon_get_branch` | read | Get a branch |
| `neon_create_branch` | **write** | Create a branch |
| `neon_list_databases` | read | List databases |
| `neon_list_roles` | read | List roles |
| `neon_get_branch_schema` | read | Get a branch schema |
| `neon_list_endpoints` | read | List compute endpoints |
| `neon_start_endpoint` | **write** | Start a compute endpoint |
| `neon_suspend_endpoint` | **write** | Suspend a compute endpoint |
| `neon_list_operations` | read | List operations |
| `neon_get_operation` | read | Get an operation |
| `neon_get_consumption` | read | Get consumption metrics |
| `neon_usage_status` | meta | Usage status (free-tier meter) |
| `neon_request_feature` | meta | Request a missing feature |
| `neon_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `neon_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/neon/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `neon_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `neon_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `neon_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
