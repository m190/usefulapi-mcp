# Annature MCP by usefulapi

Use your [Annature](https://annature.com.au) account from Claude, Cursor, or any MCP client. Read envelopes, templates and status reports, and create unsent draft envelopes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://annature.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://annature.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http annature https://annature.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=annature&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fannature.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "annature": {
      "url": "https://annature.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Annature credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/annature/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Annature API ID** and **private API key** (Annature → Settings → Developers). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `annature_list_envelopes` | read | List envelopes |
| `annature_get_envelope` | read | Get envelope |
| `annature_list_templates` | read | List templates |
| `annature_list_accounts` | read | List accounts |
| `annature_get_organisation` | read | Get organisation |
| `annature_create_draft_envelope` | **write** | Create draft envelope |
| `annature_envelope_status_report` | read | Envelope status report |
| `annature_usage_status` | meta | Usage status (free-tier meter) |
| `annature_request_feature` | meta | Request a missing feature |
| `annature_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `annature_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/annature/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `annature_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `annature_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `annature_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
