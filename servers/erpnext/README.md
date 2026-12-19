# ERPNext MCP by usefulapi

Use your [ERPNext](https://erpnext.com) account from Claude, Cursor, or any MCP client. Read records of any DocType, create draft records, and update fields of existing records in your ERPNext site. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://erpnext.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://erpnext.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http erpnext https://erpnext.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=erpnext&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ferpnext.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "erpnext": {
      "url": "https://erpnext.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ERPNext credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/erpnext/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **ERPNext site address** (the public https address you open in the browser), **API key** and **API secret** (created on the API user's record under API Access → Generate Keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `erpnext_get_logged_user` | read | Get logged-in user |
| `erpnext_list_documents` | read | List documents |
| `erpnext_get_document` | read | Get document |
| `erpnext_create_document` | **write** | Create draft document |
| `erpnext_update_document` | **write** | Update document |
| `erpnext_usage_status` | meta | Usage status (free-tier meter) |
| `erpnext_request_feature` | meta | Request a missing feature |
| `erpnext_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `erpnext_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/erpnext/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `erpnext_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `erpnext_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `erpnext_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
