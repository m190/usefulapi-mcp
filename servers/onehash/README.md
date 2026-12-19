# OneHash MCP by usefulapi

Use your [OneHash](https://www.onehash.ai) account from Claude, Cursor, or any MCP client. List, read, create and update records of any DocType on your OneHash site. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://onehash.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://onehash.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http onehash https://onehash.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=onehash&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fonehash.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "onehash": {
      "url": "https://onehash.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your OneHash credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/onehash/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **OneHash site name** (the part before `.onehash.ai`) and the **API key** and **API secret** of an API user, found on the user's form under API Access. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `onehash_get_logged_user` | read | Get logged-in user |
| `onehash_list_documents` | read | List documents |
| `onehash_get_document` | read | Get document |
| `onehash_create_document` | **write** | Create document |
| `onehash_update_document` | **write** | Update document |
| `onehash_usage_status` | meta | Usage status (free-tier meter) |
| `onehash_request_feature` | meta | Request a missing feature |
| `onehash_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `onehash_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/onehash/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `onehash_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `onehash_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `onehash_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
