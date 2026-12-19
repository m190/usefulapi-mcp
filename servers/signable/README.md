# Signable MCP by usefulapi

Use your [Signable](https://www.signable.co.uk) account from Claude, Cursor, or any MCP client. It reads envelopes, templates, contacts and company settings, and it can add or change contacts, send signer reminders and cancel envelopes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://signable.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://signable.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http signable https://signable.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=signable&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsignable.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "signable": {
      "url": "https://signable.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Signable credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/signable/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Signable API key** (Company Settings → API & Webhooks → Add API Key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `signable_list_envelopes` | read | List envelopes |
| `signable_get_envelope` | read | Get an envelope |
| `signable_list_templates` | read | List templates |
| `signable_get_template` | read | Get a template |
| `signable_list_contacts` | read | List contacts |
| `signable_get_contact` | read | Get a contact |
| `signable_list_contact_envelopes` | read | List a contact's envelopes |
| `signable_get_settings` | read | Get company settings |
| `signable_create_contact` | **write** | Create a contact |
| `signable_update_contact` | **write** | Update a contact |
| `signable_send_envelope_reminder` | **write** | Send an envelope reminder |
| `signable_cancel_envelope` | **write** | Cancel an envelope |
| `signable_usage_status` | meta | Usage status (free-tier meter) |
| `signable_request_feature` | meta | Request a missing feature |
| `signable_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `signable_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/signable/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `signable_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `signable_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `signable_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
