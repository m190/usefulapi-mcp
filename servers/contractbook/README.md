# Contractbook MCP by usefulapi

Use your [Contractbook](https://contractbook.com) account from Claude, Cursor, or any MCP client. Read contracts, templates, spaces and automations, and create contract drafts from templates. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://contractbook.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://contractbook.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http contractbook https://contractbook.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=contractbook&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcontractbook.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "contractbook": {
      "url": "https://contractbook.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Contractbook credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/contractbook/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **Contractbook API key** (Contractbook → Settings → API; the API must be enabled for your plan). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `contractbook_list_documents` | read | List documents |
| `contractbook_get_document` | read | Get document |
| `contractbook_list_templates` | read | List templates |
| `contractbook_get_template` | read | Get template |
| `contractbook_create_document_from_template` | **write** | Create draft from template |
| `contractbook_get_space_tree` | read | Get space tree |
| `contractbook_list_automations` | read | List automations |
| `contractbook_usage_status` | meta | Usage status (free-tier meter) |
| `contractbook_request_feature` | meta | Request a missing feature |
| `contractbook_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `contractbook_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/contractbook/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `contractbook_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `contractbook_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `contractbook_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
