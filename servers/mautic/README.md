# Mautic MCP by usefulapi

Use your [Mautic](https://www.mautic.org) account from Claude, Cursor, or any MCP client. Read contacts, segments and campaigns, and make single-contact changes to them. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mautic.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mautic.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mautic https://mautic.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mautic&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmautic.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mautic": {
      "url": "https://mautic.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mautic credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mautic/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **Mautic instance URL** (the public https site root), **API client id** and **API client secret** (created under Settings → API Credentials, after the API is turned on in Settings → Configuration → API Settings). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mautic_current_user` | read | Get the current user |
| `mautic_list_contacts` | read | List contacts |
| `mautic_get_contact` | read | Get a contact |
| `mautic_list_contact_fields` | read | List contact fields |
| `mautic_get_contact_segments` | read | Get a contact's segments |
| `mautic_get_contact_campaigns` | read | Get a contact's campaigns |
| `mautic_list_segments` | read | List segments |
| `mautic_list_campaigns` | read | List campaigns |
| `mautic_list_campaign_contacts` | read | List campaign contacts |
| `mautic_create_contact` | **write** | Create a contact |
| `mautic_update_contact` | **write** | Update a contact |
| `mautic_add_contact_to_segment` | **write** | Add a contact to a segment |
| `mautic_remove_contact_from_segment` | **write** | Remove a contact from a segment |
| `mautic_add_contact_to_campaign` | **write** | Add a contact to a campaign |
| `mautic_remove_contact_from_campaign` | **write** | Remove a contact from a campaign |
| `mautic_usage_status` | meta | Usage status (free-tier meter) |
| `mautic_request_feature` | meta | Request a missing feature |
| `mautic_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mautic_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mautic/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mautic_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mautic_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mautic_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
