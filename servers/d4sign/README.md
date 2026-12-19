# D4Sign MCP by usefulapi

Use your [D4Sign](https://www.d4sign.com.br) account from Claude, Cursor, or any MCP client. Read vaults, documents and signing status, send documents to signers, and cancel documents. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://d4sign.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://d4sign.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http d4sign https://d4sign.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=d4sign&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fd4sign.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "d4sign": {
      "url": "https://d4sign.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your D4Sign credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/d4sign/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **D4Sign tokenAPI** and, only if your account has it enabled, your **cryptKey**, both from **Dev API** in D4Sign. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `d4sign_list_safes` | read | List vaults (safes) |
| `d4sign_get_account_balance` | read | Get account balance |
| `d4sign_list_folders` | read | List folders in a vault |
| `d4sign_list_documents` | read | List documents |
| `d4sign_list_safe_documents` | read | List documents in a vault |
| `d4sign_list_documents_by_phase` | read | List documents by phase |
| `d4sign_get_document` | read | Get a document |
| `d4sign_get_document_dimensions` | read | Get page dimensions |
| `d4sign_list_attachments` | read | List attachments |
| `d4sign_list_powerform_responses` | read | List PowerForm responses |
| `d4sign_get_download_url` | read | Get a download link |
| `d4sign_get_view_urls` | read | Get view links |
| `d4sign_send_to_signers` | **write** | Send document to signers |
| `d4sign_cancel_document` | **write** | Cancel a document |
| `d4sign_usage_status` | meta | Usage status (free-tier meter) |
| `d4sign_request_feature` | meta | Request a missing feature |
| `d4sign_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `d4sign_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/d4sign/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `d4sign_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `d4sign_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `d4sign_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
