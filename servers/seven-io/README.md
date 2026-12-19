# seven.io MCP by usefulapi

Use your [seven.io](https://www.seven.io) account from Claude, Cursor, or any MCP client. It sends SMS, reads message logs, contacts and pricing, and runs phone number lookups. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://seven-io.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://seven-io.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http seven-io https://seven-io.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=seven-io&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fseven-io.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "seven-io": {
      "url": "https://seven-io.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your seven.io credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/seven-io/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **seven.io API key** (Developer area at dashboard.seven.io/developer/api). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `sevenio_get_balance` | read | Get balance |
| `sevenio_get_pricing` | read | Get pricing |
| `sevenio_get_analytics` | read | Get analytics |
| `sevenio_get_message_status` | read | Get message status |
| `sevenio_list_sent_messages` | read | List sent messages |
| `sevenio_list_received_messages` | read | List received messages |
| `sevenio_list_voice_calls` | read | List voice calls |
| `sevenio_lookup_format` | read | Validate phone number format |
| `sevenio_lookup_hlr` | **write** | HLR lookup |
| `sevenio_lookup_mnp` | **write** | MNP lookup |
| `sevenio_lookup_cnam` | **write** | CNAM lookup |
| `sevenio_lookup_rcs` | read | RCS capability lookup |
| `sevenio_list_contacts` | read | List contacts |
| `sevenio_get_contact` | read | Get a contact |
| `sevenio_list_groups` | read | List contact groups |
| `sevenio_get_group` | read | Get a contact group |
| `sevenio_list_active_numbers` | read | List active phone numbers |
| `sevenio_list_subaccounts` | read | List subaccounts |
| `sevenio_list_webhooks` | read | List webhooks |
| `sevenio_send_sms` | **write** | Send SMS |
| `sevenio_usage_status` | meta | Usage status (free-tier meter) |
| `sevenio_request_feature` | meta | Request a missing feature |
| `sevenio_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `sevenio_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/seven-io/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `sevenio_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `sevenio_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `sevenio_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
