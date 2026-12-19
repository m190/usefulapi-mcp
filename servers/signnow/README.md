# signNow MCP by usefulapi

Use your [signNow](https://www.signnow.com) account from Claude, Cursor, or any MCP client. It reads documents, document groups, templates, audit history, completed-form values, folders and webhook subscriptions, and makes no changes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://signnow.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://signnow.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http signnow https://signnow.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=signnow&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsignnow.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "signnow": {
      "url": "https://signnow.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your signNow credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/signnow/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **signNow API key** (signNow API dashboard → Apps and Keys → your app → API Keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `signnow_get_user` | read | Get the signed-in user |
| `signnow_list_folders` | read | List folders |
| `signnow_list_event_subscriptions` | read | List event subscriptions |
| `signnow_list_documents` | read | List documents |
| `signnow_get_document` | read | Get a document |
| `signnow_get_document_history` | read | Get document history |
| `signnow_get_document_fields` | read | Get field values of a completed document |
| `signnow_list_document_roles` | read | List document roles |
| `signnow_list_freeform_invites` | read | List freeform invites of a document |
| `signnow_list_document_groups` | read | List document groups |
| `signnow_get_document_group` | read | Get a document group |
| `signnow_list_document_group_templates` | read | List document group templates |
| `signnow_get_template_routing` | read | Get template recipients and routing |
| `signnow_list_template_copies` | read | List documents created from a template |
| `signnow_usage_status` | meta | Usage status (free-tier meter) |
| `signnow_request_feature` | meta | Request a missing feature |
| `signnow_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `signnow_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/signnow/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `signnow_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `signnow_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `signnow_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
