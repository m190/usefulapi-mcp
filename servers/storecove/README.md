# Storecove MCP by usefulapi

Use your [Storecove](https://www.storecove.com) account from Claude, Cursor, or any MCP client. Check Peppol e-invoice receivers, read delivery evidence, and send e-invoices. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://storecove.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://storecove.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http storecove https://storecove.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=storecove&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fstorecove.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "storecove": {
      "url": "https://storecove.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Storecove credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/storecove/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Storecove API key**, found under **API keys** in your Storecove account. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `storecove_discover_participant` | read | Discover a Peppol participant |
| `storecove_get_legal_entity` | read | Get a legal entity |
| `storecove_get_administration` | read | Get an administration |
| `storecove_get_document_submission_evidence` | read | Get document submission evidence |
| `storecove_get_purchase_invoice` | read | Get a received purchase invoice |
| `storecove_submit_document` | **write** | Send an invoice |
| `storecove_usage_status` | meta | Usage status (free-tier meter) |
| `storecove_request_feature` | meta | Request a missing feature |
| `storecove_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `storecove_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/storecove/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `storecove_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `storecove_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `storecove_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
