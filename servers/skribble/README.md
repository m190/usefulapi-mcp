# Skribble MCP by usefulapi

Use your [Skribble](https://skribble.com) account from Claude, Cursor, or any MCP client. List and inspect signature requests, get their reports, and create, remind, withdraw or delete simple e-signature requests. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://skribble.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://skribble.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http skribble https://skribble.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=skribble&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fskribble.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "skribble": {
      "url": "https://skribble.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Skribble credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/skribble/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Skribble API username** (it starts with `api_`) and your **API key**, from the API user you create in the Skribble admin area, and your **region** (Switzerland or Germany). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `skribble_list_signature_requests` | read | List signature requests |
| `skribble_get_signature_request` | read | Get a signature request |
| `skribble_get_signature_report` | read | Get a signature report |
| `skribble_list_signature_callbacks` | read | List callbacks of a signature request |
| `skribble_list_signature_activities` | read | List signature activities |
| `skribble_list_documents` | read | List uploaded documents |
| `skribble_get_document` | read | Get an uploaded document |
| `skribble_get_user_signature_qualities` | read | Get signature qualities of a user |
| `skribble_get_system_health` | read | Get Skribble system health |
| `skribble_create_signature_request` | **write** | Create a signature request (one signer) |
| `skribble_create_signature_request_multi_signer` | **write** | Create a signature request (several signers) |
| `skribble_remind_signers` | **write** | Remind the open signers |
| `skribble_withdraw_signature_request` | **write** | Withdraw a signature request |
| `skribble_delete_signature_request` | **write** | Delete a signature request |
| `skribble_usage_status` | meta | Usage status (free-tier meter) |
| `skribble_request_feature` | meta | Request a missing feature |
| `skribble_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `skribble_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/skribble/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `skribble_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `skribble_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `skribble_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
