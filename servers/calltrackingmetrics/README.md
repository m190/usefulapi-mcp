# CallTrackingMetrics MCP by usefulapi

Use your [CallTrackingMetrics](https://www.ctm.com) account from Claude, Cursor, or any MCP client. Read calls, texts, transcriptions, sales, contact lists and reports, and tag calls or add contacts to lists. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://calltrackingmetrics.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://calltrackingmetrics.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http calltrackingmetrics https://calltrackingmetrics.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=calltrackingmetrics&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fcalltrackingmetrics.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "calltrackingmetrics": {
      "url": "https://calltrackingmetrics.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your CallTrackingMetrics credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/calltrackingmetrics/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Access Key**, the **Secret Key** and the numeric **account ID** (the number in your account URL). Get the keys under Account Settings (or Agency Settings for a multi-account key) after you turn on API access. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `calltrackingmetrics_get_account` | read | Get account |
| `calltrackingmetrics_list_tracking_numbers` | read | List tracking numbers |
| `calltrackingmetrics_get_tracking_number` | read | Get tracking number |
| `calltrackingmetrics_list_receiving_numbers` | read | List receiving numbers |
| `calltrackingmetrics_list_target_numbers` | read | List target numbers |
| `calltrackingmetrics_list_call_settings` | read | List call settings |
| `calltrackingmetrics_list_agents` | read | List agents |
| `calltrackingmetrics_list_smart_routers` | read | List smart routers |
| `calltrackingmetrics_list_dialers` | read | List dialers |
| `calltrackingmetrics_list_activities` | read | List call activities |
| `calltrackingmetrics_get_activity` | read | Get call activity |
| `calltrackingmetrics_get_call_transcription` | read | Get call transcription |
| `calltrackingmetrics_get_sale` | read | Get call sale |
| `calltrackingmetrics_list_sms` | read | List text messages |
| `calltrackingmetrics_get_sms` | read | Get text message |
| `calltrackingmetrics_list_contact_lists` | read | List contact lists |
| `calltrackingmetrics_list_contacts` | read | List contacts in a list |
| `calltrackingmetrics_check_contact_in_list` | read | Check phone number in a list |
| `calltrackingmetrics_lookup_objects` | read | Look up objects |
| `calltrackingmetrics_report_series` | read | Report call series |
| `calltrackingmetrics_add_call_comment` | **write** | Add call comment |
| `calltrackingmetrics_add_call_tag` | **write** | Add call tag |
| `calltrackingmetrics_remove_call_tag` | **write** | Remove call tag |
| `calltrackingmetrics_add_contact_to_list` | **write** | Add contact to a list |
| `calltrackingmetrics_usage_status` | meta | Usage status (free-tier meter) |
| `calltrackingmetrics_request_feature` | meta | Request a missing feature |
| `calltrackingmetrics_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `calltrackingmetrics_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/calltrackingmetrics/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `calltrackingmetrics_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `calltrackingmetrics_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `calltrackingmetrics_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
