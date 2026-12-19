# HERO Software MCP by usefulapi

Use your [HERO Software](https://hero-software.de) account from Claude, Cursor, or any MCP client. Read contacts, projects, offers, invoices and project log entries, and run read-only GraphQL queries. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://hero-software.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://hero-software.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http hero-software https://hero-software.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=hero-software&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fhero-software.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "hero-software": {
      "url": "https://hero-software.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your HERO Software credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/hero-software/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **HERO API key** (HERO support issues the key on request, see the HERO API documentation). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `hero_list_contacts` | read | List contacts |
| `hero_list_projects` | read | List projects |
| `hero_get_project` | read | Get a project with documents and log |
| `hero_list_documents` | read | List documents |
| `hero_run_query` | read | Run a read-only GraphQL query |
| `hero_usage_status` | meta | Usage status (free-tier meter) |
| `hero_request_feature` | meta | Request a missing feature |
| `hero_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `hero_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/hero-software/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `hero_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `hero_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `hero_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
