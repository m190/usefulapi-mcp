# Emitti MCP by usefulapi

Use your [Emitti](https://emitti.com.br) account from Claude, Cursor, or any MCP client. Issue, check and cancel NFS-e service invoices and NFC-e retail notes, and replace NFS-e invoices. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://emitti.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://emitti.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http emitti https://emitti.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=emitti&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Femitti.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "emitti": {
      "url": "https://emitti.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Emitti credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/emitti/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **Emitti API key** (Emitti dashboard → API keys; sk_test_ for the sandbox, sk_live_ for real notes). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `emitti_list_municipios` | read | List municipalities |
| `emitti_get_municipio` | read | Get municipality |
| `emitti_list_nfce_ufs` | read | List NFC-e states |
| `emitti_get_emission` | read | Get emission status |
| `emitti_issue_nfse` | **write** | Issue service invoice (NFS-e) |
| `emitti_cancel_nfse` | **write** | Cancel service invoice (NFS-e) |
| `emitti_replace_nfse` | **write** | Replace service invoice (NFS-e) |
| `emitti_issue_nfce` | **write** | Issue retail receipt (NFC-e) |
| `emitti_cancel_nfce` | **write** | Cancel retail receipt (NFC-e) |
| `emitti_usage_status` | meta | Usage status (free-tier meter) |
| `emitti_request_feature` | meta | Request a missing feature |
| `emitti_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `emitti_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/emitti/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `emitti_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `emitti_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `emitti_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
