# CallHub MCP by usefulapi

Use your [CallHub](https://callhub.io) account from Claude, Cursor, or any MCP client. Read contacts, phonebooks, campaigns and do-not-call lists, and create contacts or add them to phonebooks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://callhub.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://callhub.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http callhub https://callhub.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=callhub&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcallhub.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "callhub": {
      "url": "https://callhub.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your CallHub credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/callhub/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **CallHub API key** and your **region** (both in Settings → Account → API Key; the region is the part of your API Domain shown there, for example na1). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `callhub_get_users` | read | List account users |
| `callhub_list_teams` | read | List teams |
| `callhub_list_agents` | read | List agents |
| `callhub_list_webhooks` | read | List webhooks |
| `callhub_list_contacts` | read | List or search contacts |
| `callhub_get_contact` | read | Get contact |
| `callhub_get_contact_fields` | read | List contact fields |
| `callhub_list_custom_fields` | read | List custom fields |
| `callhub_create_contact` | **write** | Create contact |
| `callhub_list_phonebooks` | read | List phonebooks |
| `callhub_get_phonebook_contacts` | read | List phonebook contacts |
| `callhub_get_phonebook_numbers_count` | read | Count phonebook numbers |
| `callhub_add_contacts_to_phonebook` | **write** | Add contacts to phonebook |
| `callhub_list_sms_campaigns` | read | List SMS campaigns |
| `callhub_list_voice_broadcasts` | read | List voice broadcasts |
| `callhub_list_callcenter_campaigns` | read | List call center campaigns |
| `callhub_list_dnc_lists` | read | List do-not-call lists |
| `callhub_usage_status` | meta | Usage status (free-tier meter) |
| `callhub_request_feature` | meta | Request a missing feature |
| `callhub_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `callhub_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/callhub/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `callhub_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `callhub_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `callhub_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
