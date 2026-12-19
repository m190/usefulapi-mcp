# Quentn MCP by usefulapi

Use your [Quentn](https://www.quentn.com) account from Claude, Cursor, or any MCP client. Read contacts, tags, pipelines, deals and campaign statistics, and write contacts, contact tags and deals. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://quentn.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://quentn.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http quentn https://quentn.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=quentn&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fquentn.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "quentn": {
      "url": "https://quentn.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Quentn credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/quentn/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Quentn system address** (the part before .quentn.com in your system URL, for example xk7mdf.eu-5) and a **Quentn API key** (Quentn → Settings → Quentn API V3, Basic plan or higher). The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `quentn_list_contacts` | read | List contacts |
| `quentn_get_contact` | read | Get a contact |
| `quentn_count_contacts` | read | Count contacts |
| `quentn_list_contact_tags` | read | List a contact's tags |
| `quentn_list_tags` | read | List tags |
| `quentn_list_contact_fields` | read | List custom contact fields |
| `quentn_list_pipelines` | read | List sales pipelines |
| `quentn_list_pipeline_stages` | read | List pipeline stages |
| `quentn_list_opportunities` | read | List opportunities |
| `quentn_get_contact_pipeline_status` | read | Get a contact's deals |
| `quentn_list_lost_reasons` | read | List lost reasons |
| `quentn_list_campaigns` | read | List campaigns |
| `quentn_get_campaign_stats` | read | Get campaign statistics |
| `quentn_list_webpages` | read | List webpages |
| `quentn_list_domains` | read | List own domains |
| `quentn_create_contact` | **write** | Create a contact |
| `quentn_update_contact` | **write** | Update a contact |
| `quentn_add_contact_tags` | **write** | Add tags to a contact |
| `quentn_remove_contact_tags` | **write** | Remove tags from a contact |
| `quentn_create_opportunity` | **write** | Create an opportunity |
| `quentn_move_opportunity` | **write** | Move, win or lose an opportunity |
| `quentn_usage_status` | meta | Usage status (free-tier meter) |
| `quentn_request_feature` | meta | Request a missing feature |
| `quentn_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `quentn_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/quentn/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `quentn_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `quentn_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `quentn_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
