# Dotdigital MCP by usefulapi

Use your [Dotdigital](https://www.dotdigital.com) account from Claude, Cursor, or any MCP client. It reads campaign results, contacts, unsubscribes and address books, and cannot send or change anything. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://dotdigital.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://dotdigital.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http dotdigital https://dotdigital.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=dotdigital&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdotdigital.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "dotdigital": {
      "url": "https://dotdigital.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Dotdigital credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/dotdigital/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Dotdigital API user name** and **API password** (Settings → API users), and your **account region** (`r1`, `r2` or `r3`, shown in your account's API address, for example `https://r1-api.dotdigital.com`). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `dotdigital_get_account_info` | read | Get account information |
| `dotdigital_list_address_books` | read | List address books |
| `dotdigital_get_address_book` | read | Get an address book |
| `dotdigital_list_segments` | read | List segments |
| `dotdigital_list_data_fields` | read | List contact data fields |
| `dotdigital_get_contact` | read | Get a contact |
| `dotdigital_list_contacts` | read | List contacts |
| `dotdigital_list_unsubscribed_contacts` | read | List unsubscribed contacts |
| `dotdigital_list_campaigns` | read | List campaigns |
| `dotdigital_get_campaign` | read | Get a campaign |
| `dotdigital_get_campaign_summary` | read | Get a campaign summary |
| `dotdigital_get_campaign_send_status` | read | Get campaign send status |
| `dotdigital_list_campaign_opens` | read | List campaign opens |
| `dotdigital_list_campaign_clicks` | read | List campaign clicks |
| `dotdigital_list_campaign_hard_bounces` | read | List campaign hard bounces |
| `dotdigital_get_campaign_activity_for_contact` | read | Get a contact's campaign activity |
| `dotdigital_get_campaign_metrics` | read | Get daily campaign metrics |
| `dotdigital_usage_status` | meta | Usage status (free-tier meter) |
| `dotdigital_request_feature` | meta | Request a missing feature |
| `dotdigital_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `dotdigital_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/dotdigital/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `dotdigital_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `dotdigital_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `dotdigital_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
