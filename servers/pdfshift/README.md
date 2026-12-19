# PDFShift MCP by usefulapi

Use your [PDFShift](https://pdfshift.io) account from Claude, Cursor, or any MCP client. Convert HTML and URLs to PDF or images, manage HTML templates and read credits. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://pdfshift.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://pdfshift.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http pdfshift https://pdfshift.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=pdfshift&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpdfshift.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "pdfshift": {
      "url": "https://pdfshift.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your PDFShift credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/pdfshift/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **PDFShift secret API key** (PDFShift dashboard → API Keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `pdfshift_convert_to_pdf` | **write** | Convert to PDF |
| `pdfshift_convert_to_image` | **write** | Convert to image |
| `pdfshift_list_templates` | read | List templates |
| `pdfshift_get_template_html` | read | Get template HTML |
| `pdfshift_create_template` | **write** | Create template |
| `pdfshift_update_template` | **write** | Update template |
| `pdfshift_delete_template` | **write** | Delete template |
| `pdfshift_get_account` | read | Get account |
| `pdfshift_get_credits_usage` | read | Get credits usage |
| `pdfshift_list_plans` | read | List plans and prices |
| `pdfshift_list_invoices` | read | List invoices |
| `pdfshift_list_logs` | read | List conversion logs |
| `pdfshift_get_log` | read | Get conversion log |
| `pdfshift_usage_status` | meta | Usage status (free-tier meter) |
| `pdfshift_request_feature` | meta | Request a missing feature |
| `pdfshift_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `pdfshift_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/pdfshift/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `pdfshift_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `pdfshift_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `pdfshift_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
