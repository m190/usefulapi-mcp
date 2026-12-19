# DocuWare MCP by usefulapi

Use your [DocuWare](https://www.docuware.com) account from Claude, Cursor, or any MCP client. List accessible file cabinets and documents, and read document metadata and index fields. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://docuware.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://docuware.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http docuware https://docuware.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=docuware&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdocuware.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "docuware": {
      "url": "https://docuware.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your DocuWare credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/docuware/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **DocuWare Cloud name** (the label before `.docuware.cloud` in your URL), **username**, and **password**. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `docuware_list_file_cabinets` | read | List DocuWare file cabinets |
| `docuware_list_documents` | read | List documents in a DocuWare cabinet |
| `docuware_index_field_distribution_report` | read | Summarize a DocuWare index field |
| `docuware_get_document` | read | Get a DocuWare document record |
| `docuware_usage_status` | meta | Usage status (free-tier meter) |
| `docuware_request_feature` | meta | Request a missing feature |
| `docuware_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `docuware_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/docuware/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `docuware_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `docuware_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `docuware_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
