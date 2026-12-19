# Plunk MCP by usefulapi

Use your [Plunk](https://www.useplunk.com) account from Claude, Cursor, or any MCP client. Read and manage contacts, templates and campaigns, read segments and sent emails, and send email. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://plunk.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://plunk.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http plunk https://plunk.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=plunk&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fplunk.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "plunk": {
      "url": "https://plunk.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Plunk credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/plunk/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Plunk secret API key** (`sk_…`, from Settings → API Keys in Plunk; public `pk_…` keys are rejected). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `plunk_list_contacts` | read | List contacts |
| `plunk_get_contact` | read | Get a contact |
| `plunk_list_templates` | read | List templates |
| `plunk_list_campaigns` | read | List campaigns |
| `plunk_list_segments` | read | List segments |
| `plunk_get_email` | read | Get an email |
| `plunk_create_contact` | **write** | Create or update a contact |
| `plunk_update_contact` | **write** | Update a contact |
| `plunk_delete_contact` | **write** | Delete a contact |
| `plunk_create_template` | **write** | Create a template |
| `plunk_create_campaign` | **write** | Create a campaign (draft) |
| `plunk_send_campaign` | **write** | Send or schedule a campaign |
| `plunk_send_email` | **write** | Send a transactional email |
| `plunk_usage_status` | meta | Usage status (free-tier meter) |
| `plunk_request_feature` | meta | Request a missing feature |
| `plunk_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `plunk_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/plunk/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `plunk_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `plunk_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `plunk_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
