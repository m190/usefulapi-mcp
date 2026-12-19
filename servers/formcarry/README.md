# Formcarry MCP by usefulapi

Use your [Formcarry](https://formcarry.com) account from Claude, Cursor, or any MCP client. Read forms, submissions, fields and webhook deliveries, and move submissions to spam or back. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://formcarry.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://formcarry.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http formcarry https://formcarry.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=formcarry&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fformcarry.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "formcarry": {
      "url": "https://formcarry.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Formcarry credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/formcarry/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Formcarry team API key** (starts with fc_live_; from the API page in the dashboard). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `formcarry_me` | read | Show the connected key |
| `formcarry_list_email_servers` | read | List email servers |
| `formcarry_list_forms` | read | List forms |
| `formcarry_get_form` | read | Get a form |
| `formcarry_list_form_fields` | read | List form fields |
| `formcarry_list_submissions` | read | List submissions |
| `formcarry_get_submission` | read | Get a submission |
| `formcarry_count_submissions` | read | Count submissions |
| `formcarry_search_submissions` | read | Search submissions across forms |
| `formcarry_list_submission_deliveries` | read | Read submission deliveries |
| `formcarry_list_webhooks` | read | List webhooks |
| `formcarry_get_webhook` | read | Get a webhook |
| `formcarry_list_webhook_deliveries` | read | List webhook deliveries |
| `formcarry_mark_submission_spam` | **write** | Mark a submission as spam |
| `formcarry_restore_submission` | **write** | Restore a submission from spam |
| `formcarry_usage_status` | meta | Usage status (free-tier meter) |
| `formcarry_request_feature` | meta | Request a missing feature |
| `formcarry_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `formcarry_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/formcarry/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `formcarry_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `formcarry_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `formcarry_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
