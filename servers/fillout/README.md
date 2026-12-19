# Fillout MCP by usefulapi

Use [Fillout](https://www.fillout.com) from Claude, Cursor, or any MCP client — read forms and their questions, list, count and export submissions, and create submissions and webhooks.
Hosted, no local install: connect with your own Fillout credentials.

**Live endpoint:** `https://fillout.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io/fillout

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://fillout.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http fillout https://fillout.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=fillout&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ffillout.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "fillout": {
      "url": "https://fillout.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Fillout credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/fillout/

<!-- connect:end (generated above, edit below) -->

On first connect you'll provide your **Fillout API key** (Settings → Developer) and your data region (US or EU).
They're validated, stored per-user, and scoped to you — no keys in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `fillout_list_forms` | read | List forms |
| `fillout_get_form` | read | Get form questions and metadata |
| `fillout_list_submissions` | read | List submissions |
| `fillout_get_submission` | read | Get one submission |
| `fillout_count_submissions` | read | Count submissions |
| `fillout_export_submissions` | read | Export submissions |
| `fillout_create_submissions` | **write** | Create submissions |
| `fillout_create_webhook` | **write** | Create a submission webhook |
| `fillout_remove_webhook` | **write** | Remove a submission webhook |
| `fillout_usage_status` | meta | Usage status (free-tier meter) |
| `fillout_request_feature` | meta | Request a missing feature |
| `fillout_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `fillout_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/fillout/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `fillout_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `fillout_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `fillout_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT © usefulapi. Not affiliated with or endorsed by Fillout.
