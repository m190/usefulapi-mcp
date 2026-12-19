# Mailrelay MCP by usefulapi

Use your [Mailrelay](https://mailrelay.com) account from Claude, Cursor, or any MCP client. Read subscribers, campaign results and automations, and add, update or tag subscribers. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mailrelay.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mailrelay.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mailrelay https://mailrelay.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mailrelay&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmailrelay.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mailrelay": {
      "url": "https://mailrelay.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mailrelay credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mailrelay/

<!-- connect:end (generated above, edit below) -->

On first connect you provide your **Mailrelay account domain** (the first part of your address, `acme` for `acme.ipzmarketing.com`) and a **Mailrelay API key** (Settings → API keys). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mailrelay_get_account_package` | read | Get account package |
| `mailrelay_get_stats` | read | Get stats summary |
| `mailrelay_list_subscribers` | read | List subscribers |
| `mailrelay_get_subscriber` | read | Get a subscriber |
| `mailrelay_get_subscriber_tags` | read | List a subscriber's tags |
| `mailrelay_list_groups` | read | List groups |
| `mailrelay_get_group` | read | Get a group |
| `mailrelay_list_segments` | read | List segments |
| `mailrelay_list_segment_subscribers` | read | List a segment's subscribers |
| `mailrelay_list_tags` | read | List tags |
| `mailrelay_list_custom_fields` | read | List custom fields |
| `mailrelay_list_campaigns` | read | List campaigns |
| `mailrelay_get_campaign` | read | Get a campaign |
| `mailrelay_list_sent_campaigns` | read | List sent campaigns |
| `mailrelay_get_sent_campaign` | read | Get a sent campaign |
| `mailrelay_get_sent_campaign_clicks` | read | List clicks of a sent campaign |
| `mailrelay_list_unsubscribe_events` | read | List unsubscribe events |
| `mailrelay_list_automations` | read | List automations |
| `mailrelay_get_automation_stats` | read | Get automation stats |
| `mailrelay_create_subscriber` | **write** | Add a subscriber |
| `mailrelay_update_subscriber` | **write** | Update a subscriber |
| `mailrelay_add_subscriber_tags` | **write** | Add tags to a subscriber |
| `mailrelay_remove_subscriber_tags` | **write** | Remove tags from a subscriber |
| `mailrelay_usage_status` | meta | Usage status (free-tier meter) |
| `mailrelay_request_feature` | meta | Request a missing feature |
| `mailrelay_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mailrelay_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mailrelay/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mailrelay_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mailrelay_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mailrelay_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
