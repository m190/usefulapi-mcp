# Mailbox Power MCP by usefulapi

Use your [Mailbox Power](https://www.mailboxpower.com) account from Claude, Cursor, or any MCP client. Read contacts, groups and automations, and change contacts and group members, or enroll a contact in an automation. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mailbox-power.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mailbox-power.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mailbox-power https://mailbox-power.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mailbox-power&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmailbox-power.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mailbox-power": {
      "url": "https://mailbox-power.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mailbox Power credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mailbox-power/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Mailbox Power API key**, found under **Integrations → API Key** in the Mailbox Power app. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mailboxpower_list_contacts` | read | List contacts |
| `mailboxpower_list_groups` | read | List contact groups |
| `mailboxpower_list_group_contacts` | read | List contacts in a group |
| `mailboxpower_list_automations` | read | List automations |
| `mailboxpower_create_contact` | **write** | Create contact |
| `mailboxpower_update_contact` | **write** | Update contact |
| `mailboxpower_delete_contact` | **write** | Delete contact |
| `mailboxpower_create_group` | **write** | Create contact group |
| `mailboxpower_rename_group` | **write** | Rename contact group |
| `mailboxpower_delete_group` | **write** | Delete contact group |
| `mailboxpower_add_contact_to_group` | **write** | Add contact to group |
| `mailboxpower_remove_contact_from_group` | **write** | Remove contact from group |
| `mailboxpower_enroll_contact_in_automation` | **write** | Enroll contact in automation |
| `mailboxpower_usage_status` | meta | Usage status (free-tier meter) |
| `mailboxpower_request_feature` | meta | Request a missing feature |
| `mailboxpower_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mailboxpower_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mailbox-power/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mailboxpower_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mailboxpower_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mailboxpower_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
