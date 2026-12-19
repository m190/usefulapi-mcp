# E-goi MCP by usefulapi

Use your [E-goi](https://www.e-goi.com) account from Claude, Cursor, or any MCP client. Read lists, contacts, campaign reports and suppressions, and add contacts and tags. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://e-goi.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://e-goi.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http e-goi https://e-goi.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=e-goi&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fe-goi.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "e-goi": {
      "url": "https://e-goi.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your E-goi credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/e-goi/

<!-- connect:end (generated above, edit below) -->

On first connect you provide an **E-goi API key** (E-goi → Account settings → API keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `egoi_get_account` | read | Get account info |
| `egoi_list_lists` | read | List lists |
| `egoi_get_list` | read | Get a list |
| `egoi_list_segments` | read | List segments |
| `egoi_list_contacts` | read | List contacts |
| `egoi_get_contact` | read | Get a contact |
| `egoi_get_contact_activity` | read | Get contact activity |
| `egoi_search_contact` | read | Search a contact |
| `egoi_create_contact` | **write** | Create a contact |
| `egoi_update_contact` | **write** | Update a contact |
| `egoi_list_tags` | read | List tags |
| `egoi_create_tag` | **write** | Create a tag |
| `egoi_list_campaigns` | read | List campaigns |
| `egoi_get_email_report` | read | Get an e-mail campaign report |
| `egoi_list_automations` | read | List automations |
| `egoi_list_suppressions` | read | List suppressed addresses |
| `egoi_list_email_senders` | read | List e-mail senders |
| `egoi_list_webhooks` | read | List webhooks |
| `egoi_usage_status` | meta | Usage status (free-tier meter) |
| `egoi_request_feature` | meta | Request a missing feature |
| `egoi_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `egoi_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/e-goi/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `egoi_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `egoi_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `egoi_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
