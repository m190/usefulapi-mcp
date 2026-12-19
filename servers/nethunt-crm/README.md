# NetHunt CRM MCP by usefulapi

Use your [NetHunt CRM](https://nethunt.com) account from Claude, Cursor, or any MCP client. It reads folders, records, comments, call logs and record changes, and it can create a record, create a comment or update the fields of a record. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://nethunt-crm.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://nethunt-crm.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http nethunt-crm https://nethunt-crm.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=nethunt-crm&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fnethunt-crm.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "nethunt-crm": {
      "url": "https://nethunt-crm.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your NetHunt CRM credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/nethunt-crm/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **NetHunt account email** and a **NetHunt API key** (NetHunt account settings). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `nethuntcrm_list_folders` | read | List folders |
| `nethuntcrm_list_writable_folders` | read | List writable folders |
| `nethuntcrm_list_folder_fields` | read | List folder fields |
| `nethuntcrm_find_records` | read | Find records |
| `nethuntcrm_list_new_records` | read | List new records |
| `nethuntcrm_list_new_comments` | read | List new comments |
| `nethuntcrm_list_new_call_logs` | read | List new call logs |
| `nethuntcrm_list_new_drive_files` | read | List new Google Drive files |
| `nethuntcrm_list_updated_records` | read | List updated records |
| `nethuntcrm_list_record_changes` | read | List record changes |
| `nethuntcrm_create_record` | **write** | Create record |
| `nethuntcrm_create_comment` | **write** | Create comment |
| `nethuntcrm_update_record` | **write** | Update record |
| `nethuntcrm_usage_status` | meta | Usage status (free-tier meter) |
| `nethuntcrm_request_feature` | meta | Request a missing feature |
| `nethuntcrm_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `nethuntcrm_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/nethunt-crm/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `nethuntcrm_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `nethuntcrm_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `nethuntcrm_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
