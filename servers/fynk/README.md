# fynk MCP by usefulapi

Use your [fynk](https://www.fynk.com) account from Claude, Cursor, or any MCP client. Read documents, parties, signatories and templates; create draft documents and archive or unarchive them. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://fynk.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://fynk.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http fynk https://fynk.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=fynk&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffynk.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "fynk": {
      "url": "https://fynk.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your fynk credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/fynk/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **fynk API token** (fynk → Account Settings → Integrations → API; an account Owner creates it with the Template Reader, Document Reader and Document Manager roles). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `fynk_whoami` | read | Show API token details |
| `fynk_list_documents` | read | List documents |
| `fynk_get_document` | read | Get a document |
| `fynk_list_document_parties` | read | List document parties |
| `fynk_list_document_signatories` | read | List document signatories |
| `fynk_list_document_comments` | read | List document comments |
| `fynk_list_document_dynamic_fields` | read | List document dynamic fields |
| `fynk_list_document_metadata_values` | read | List document metadata values |
| `fynk_list_document_attachments` | read | List document attachments |
| `fynk_list_templates` | read | List templates |
| `fynk_get_template` | read | Get a template |
| `fynk_list_document_types` | read | List document types |
| `fynk_list_metadata` | read | List metadata fields |
| `fynk_list_tags` | read | List tags |
| `fynk_list_teams` | read | List teams |
| `fynk_create_document_from_template` | **write** | Create a draft document from a template |
| `fynk_archive_document` | **write** | Archive a document |
| `fynk_unarchive_document` | **write** | Unarchive a document |
| `fynk_usage_status` | meta | Usage status (free-tier meter) |
| `fynk_request_feature` | meta | Request a missing feature |
| `fynk_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `fynk_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/fynk/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `fynk_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `fynk_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `fynk_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
