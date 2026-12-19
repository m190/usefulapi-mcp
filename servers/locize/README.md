# Locize MCP by usefulapi

Use your [Locize](https://www.locize.com) account from Claude, Cursor, or any MCP client. Read languages, translation coverage and namespaces, edit translations and add missing keys. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://locize.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://locize.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http locize https://locize.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=locize&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Flocize.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "locize": {
      "url": "https://locize.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Locize credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/locize/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Locize project ID**, a **project API key** (Locize → your project → Settings → Integration → API Keys) and the **CDN type** of the project (Standard or Pro). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `locize_list_languages` | read | List languages |
| `locize_get_project_stats` | read | Get project stats |
| `locize_list_resources` | read | List namespace resources |
| `locize_get_namespace` | read | Get namespace (editor copy) |
| `locize_get_published_namespace` | read | Get namespace (published) |
| `locize_get_job` | read | Get job status |
| `locize_update_translations` | **write** | Update translations |
| `locize_report_missing_keys` | **write** | Report missing keys |
| `locize_usage_status` | meta | Usage status (free-tier meter) |
| `locize_request_feature` | meta | Request a missing feature |
| `locize_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `locize_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/locize/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `locize_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `locize_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `locize_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
