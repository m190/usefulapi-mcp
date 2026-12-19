# Smoove MCP by usefulapi

Use your [Smoove](https://www.smoove.io) account from Claude, Cursor, or any MCP client. Read contacts, lists, unsubscribes, campaign statistics and landing pages, and add, update or unsubscribe contacts. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://smoove.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://smoove.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http smoove https://smoove.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=smoove&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fsmoove.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "smoove": {
      "url": "https://smoove.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Smoove credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/smoove/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Smoove API key**, created under API Keys & pixels → Add API Key. A Read Only key reads data only. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `smoove_get_contact_fields` | read | Get contact fields |
| `smoove_list_contacts` | read | List contacts |
| `smoove_get_contact` | read | Get contact |
| `smoove_contact_exists` | read | Check contact exists |
| `smoove_list_unsubscribed_contacts` | read | List unsubscribed contacts |
| `smoove_list_lists` | read | List lists |
| `smoove_list_contacts_in_list` | read | List contacts in a list |
| `smoove_list_campaign_templates` | read | List campaign templates |
| `smoove_get_campaign_statistics` | read | Get campaign statistics |
| `smoove_list_landing_pages` | read | List landing pages |
| `smoove_upsert_contact` | **write** | Create or update contact |
| `smoove_unsubscribe_contact` | **write** | Unsubscribe contact |
| `smoove_create_list` | **write** | Create list |
| `smoove_usage_status` | meta | Usage status (free-tier meter) |
| `smoove_request_feature` | meta | Request a missing feature |
| `smoove_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `smoove_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/smoove/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `smoove_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `smoove_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `smoove_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
