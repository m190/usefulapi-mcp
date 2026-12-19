# Signeasy MCP by usefulapi

Use your [Signeasy](https://www.signeasy.com) account from Claude, Cursor, or any MCP client. It reads pending and signed envelopes and templates, and it sends signing reminders or cancels signature requests when you ask. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://signeasy.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://signeasy.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http signeasy https://signeasy.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=signeasy&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsigneasy.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "signeasy": {
      "url": "https://signeasy.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and you enter your own Signeasy app's client ID and secret, then sign in with your Signeasy account.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/signeasy/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **Signeasy app client ID** and **Signeasy app client secret**, from your live app under Apps > Live in the Signeasy API dashboard. Then you sign in to Signeasy and approve access. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `signeasy_get_account` | read | Get the signed-in account |
| `signeasy_list_pending_envelopes` | read | List pending envelopes |
| `signeasy_get_pending_envelope` | read | Get a pending envelope |
| `signeasy_list_signed_envelopes` | read | List signed envelopes |
| `signeasy_get_signed_envelope` | read | Get a signed envelope |
| `signeasy_get_signed_id_for_pending` | read | Find the signed envelope of a pending envelope |
| `signeasy_list_templates` | read | List templates |
| `signeasy_get_template` | read | Get a template |
| `signeasy_send_reminder` | **write** | Send a signing reminder |
| `signeasy_cancel_envelope` | **write** | Cancel a signature request |
| `signeasy_usage_status` | meta | Usage status (free-tier meter) |
| `signeasy_request_feature` | meta | Request a missing feature |
| `signeasy_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `signeasy_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/signeasy/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `signeasy_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `signeasy_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `signeasy_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
