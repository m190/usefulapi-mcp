# Dialpad MCP by usefulapi

Use your [Dialpad](https://www.dialpad.com) account from Claude, Cursor, or any MCP client. It reads calls, call transcripts, AI call recaps, users, offices, contacts and call centers, and it cannot change any data. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://dialpad.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://dialpad.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http dialpad https://dialpad.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=dialpad&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdialpad.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "dialpad": {
      "url": "https://dialpad.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Dialpad credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/dialpad/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Dialpad API key** from Admin Settings → My Company → Authentication → API Keys, created with the calls:list and ai_recap scopes. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `dialpad_get_company` | read | Get company |
| `dialpad_list_users` | read | List users |
| `dialpad_search_users` | read | Search users |
| `dialpad_get_user` | read | Get a user |
| `dialpad_list_offices` | read | List offices |
| `dialpad_get_office` | read | Get an office |
| `dialpad_list_departments` | read | List departments |
| `dialpad_get_department` | read | Get a department |
| `dialpad_list_calls` | read | List calls |
| `dialpad_get_call` | read | Get a call |
| `dialpad_get_call_transcript` | read | Get a call transcript |
| `dialpad_get_call_ai_recap` | read | Get a call AI recap |
| `dialpad_list_contacts` | read | List contacts |
| `dialpad_get_contact` | read | Get a contact |
| `dialpad_search_contacts` | read | Search contacts |
| `dialpad_list_call_centers` | read | List call centers |
| `dialpad_get_call_center` | read | Get a call center |
| `dialpad_get_call_center_status` | read | Get call center status |
| `dialpad_get_call_center_queue` | read | Get call center queue |
| `dialpad_list_call_labels` | read | List call labels |
| `dialpad_list_dispositions` | read | List dispositions |
| `dialpad_list_numbers` | read | List Dialpad numbers |
| `dialpad_get_number` | read | Get a Dialpad number |
| `dialpad_usage_status` | meta | Usage status (free-tier meter) |
| `dialpad_request_feature` | meta | Request a missing feature |
| `dialpad_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `dialpad_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/dialpad/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `dialpad_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `dialpad_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `dialpad_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
