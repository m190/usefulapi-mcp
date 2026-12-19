# Affinda MCP by usefulapi

Use your [Affinda](https://www.affinda.com) account from Claude, Cursor, or any MCP client. Read organizations, workspaces, document types, extracted documents and credit usage, all read only. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://affinda.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://affinda.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http affinda https://affinda.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=affinda&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Faffinda.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "affinda": {
      "url": "https://affinda.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Affinda credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/affinda/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Affinda region** (AU/global, US or EU; a key works only in its own region) and an **API key** (Settings → API Keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `affinda_list_organizations` | read | List organizations |
| `affinda_list_workspaces` | read | List workspaces |
| `affinda_get_workspace` | read | Get workspace |
| `affinda_get_workspace_usage` | read | Get workspace usage |
| `affinda_list_document_types` | read | List document types |
| `affinda_get_document_type` | read | Get document type |
| `affinda_get_document_type_json_schema` | read | Get document type JSON schema |
| `affinda_list_documents` | read | List documents |
| `affinda_get_document` | read | Get document |
| `affinda_get_usage` | read | Get usage |
| `affinda_usage_status` | meta | Usage status (free-tier meter) |
| `affinda_request_feature` | meta | Request a missing feature |
| `affinda_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `affinda_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/affinda/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `affinda_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `affinda_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `affinda_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
