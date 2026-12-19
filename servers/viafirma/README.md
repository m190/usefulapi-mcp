# Viafirma MCP by usefulapi

Use your [Viafirma](https://www.viafirma.com) account from Claude, Cursor, or any MCP client. List templates and signature requests, retrieve signed document links, and send a document for signature from an existing template. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://viafirma.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://viafirma.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http viafirma https://viafirma.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=viafirma&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fviafirma.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "viafirma": {
      "url": "https://viafirma.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Viafirma credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/viafirma/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **API application username** and **API application password** configured by an administrator under Viafirma Documents Control Panel → Applications, plus your **Viafirma user code**. Before connecting, API access must be enabled for your project and authorized for your user’s group. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `viafirma_list_templates` | read | List signature templates |
| `viafirma_list_requests` | read | List signature requests |
| `viafirma_get_request` | read | Get a signature document |
| `viafirma_get_signed_document_link` | read | Get signed document download link |
| `viafirma_create_signature_request` | **write** | Create signature request |
| `viafirma_signature_activity_report` | read | Signature activity report |
| `viafirma_usage_status` | meta | Usage status (free-tier meter) |
| `viafirma_request_feature` | meta | Request a missing feature |
| `viafirma_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `viafirma_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/viafirma/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `viafirma_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `viafirma_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `viafirma_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
