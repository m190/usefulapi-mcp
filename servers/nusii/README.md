# Nusii MCP by usefulapi

Use your [Nusii](https://nusii.com) account from Claude, Cursor, or any MCP client. Read proposals, clients, sections, line items and templates, and create or update clients, proposals and line items, without sending anything to clients. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://nusii.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://nusii.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http nusii https://nusii.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=nusii&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fnusii.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "nusii": {
      "url": "https://nusii.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Nusii credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/nusii/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Nusii API key** (Nusii → Settings → API). The key acts as the team member who created it, so it allows only what that member's role allows. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `nusii_get_account` | read | Get my Nusii account |
| `nusii_list_clients` | read | List clients |
| `nusii_get_client` | read | Get a client |
| `nusii_create_client` | **write** | Create a client |
| `nusii_update_client` | **write** | Update a client |
| `nusii_list_proposals` | read | List proposals |
| `nusii_get_proposal` | read | Get a proposal |
| `nusii_create_proposal` | **write** | Create a proposal |
| `nusii_update_proposal` | **write** | Update a proposal |
| `nusii_archive_proposal` | **write** | Archive a proposal |
| `nusii_list_proposal_activities` | read | List proposal activities |
| `nusii_get_proposal_activity` | read | Get a proposal activity |
| `nusii_list_taxations` | read | List proposal taxes |
| `nusii_list_sections` | read | List sections |
| `nusii_get_section` | read | Get a section |
| `nusii_create_section` | **write** | Create a section |
| `nusii_list_line_items` | read | List line items |
| `nusii_get_line_item` | read | Get a line item |
| `nusii_create_line_item` | **write** | Create a line item |
| `nusii_update_line_item` | **write** | Update a line item |
| `nusii_list_templates` | read | List templates |
| `nusii_get_template` | read | Get a template |
| `nusii_list_users` | read | List team members |
| `nusii_list_themes` | read | List themes |
| `nusii_list_currencies` | read | List currencies |
| `nusii_usage_status` | meta | Usage status (free-tier meter) |
| `nusii_request_feature` | meta | Request a missing feature |
| `nusii_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `nusii_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/nusii/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `nusii_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `nusii_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `nusii_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
