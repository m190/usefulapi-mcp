# KlickTipp MCP by usefulapi

Use your [KlickTipp](https://www.klicktipp.com) account from Claude, Cursor, or any MCP client. Read contacts, tags, data fields and opt-in processes, and add contacts or change their tags. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://klicktipp.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://klicktipp.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http klicktipp https://klicktipp.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=klicktipp&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fklicktipp.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "klicktipp": {
      "url": "https://klicktipp.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your KlickTipp credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/klicktipp/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **KlickTipp API user name** and **API user password** (KlickTipp → My Account → Settings → User Account → Sub-Accounts, role API User). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `klicktipp_list_contact_ids` | read | List contact ids |
| `klicktipp_list_changed_contacts` | read | List changed contacts |
| `klicktipp_get_contact` | read | Get a contact |
| `klicktipp_get_contacts` | read | Get several contacts |
| `klicktipp_find_contact_by_email` | read | Find a contact by email |
| `klicktipp_list_tagged_contacts` | read | List contacts with a tag |
| `klicktipp_list_tags` | read | List tags |
| `klicktipp_get_tag` | read | Get a tag |
| `klicktipp_list_data_fields` | read | List data fields |
| `klicktipp_get_data_field` | read | Get a data field |
| `klicktipp_list_opt_in_processes` | read | List opt-in processes |
| `klicktipp_get_opt_in_process` | read | Get an opt-in process |
| `klicktipp_add_or_update_contact` | **write** | Add or update a contact |
| `klicktipp_tag_contact` | **write** | Tag a contact |
| `klicktipp_untag_contact` | **write** | Remove a tag from a contact |
| `klicktipp_usage_status` | meta | Usage status (free-tier meter) |
| `klicktipp_request_feature` | meta | Request a missing feature |
| `klicktipp_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `klicktipp_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/klicktipp/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `klicktipp_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `klicktipp_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `klicktipp_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
