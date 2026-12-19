# Api2Pdf MCP by usefulapi

Generate PDFs and images from HTML, URLs, Markdown or office files, from Claude, Cursor, or any MCP client. Hosted, no local install — connect with your Api2Pdf API key.

**Live endpoint:** `https://api2pdf.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/api2pdf

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://api2pdf.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http api2pdf https://api2pdf.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=api2pdf&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fapi2pdf.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "api2pdf": {
      "url": "https://api2pdf.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Api2Pdf credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/api2pdf/

<!-- connect:end (generated above, edit below) -->

On first connect you'll paste your Api2Pdf API key. It's validated, stored per-user, and scoped to you.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `api2pdf_html_to_pdf` | **write** | HTML to PDF (Chrome) |
| `api2pdf_url_to_pdf` | **write** | URL to PDF (Chrome) |
| `api2pdf_markdown_to_pdf` | **write** | Markdown to PDF (Chrome) |
| `api2pdf_html_to_image` | **write** | HTML to image (Chrome) |
| `api2pdf_url_to_image` | **write** | URL to image / screenshot (Chrome) |
| `api2pdf_wkhtml_to_pdf` | **write** | HTML to PDF (wkhtmltopdf) |
| `api2pdf_office_to_pdf` | **write** | Office document to PDF (LibreOffice) |
| `api2pdf_merge_pdfs` | **write** | Merge PDFs (PDFSharp) |
| `api2pdf_compress_pdf` | **write** | Compress PDF (PDFSharp) |
| `api2pdf_extract_pages` | **write** | Extract PDF pages (PDFSharp) |
| `api2pdf_add_password` | **write** | Password-protect PDF (PDFSharp) |
| `api2pdf_convert_to_markdown` | **write** | Convert document to Markdown (MarkItDown) |
| `api2pdf_generate_barcode` | **write** | Generate barcode / QR code (Zebra) |
| `api2pdf_get_balance` | read | Get account balance |
| `api2pdf_get_status` | read | Get service status |
| `api2pdf_delete_file` | **write** | Delete a generated file |
| `api2pdf_usage_status` | meta | Usage status (free-tier meter) |
| `api2pdf_request_feature` | meta | Request a missing feature |
| `api2pdf_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `api2pdf_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** | 10,000 tool calls / month |
| **Pro+** | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/api2pdf/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `api2pdf_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `api2pdf_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `api2pdf_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
