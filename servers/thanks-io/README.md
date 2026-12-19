# Thanks.io MCP by usefulapi

Use your [Thanks.io](https://www.thanks.io) account from Claude, Cursor, or any MCP client. Read mailing lists and orders, estimate postcard costs, and send or cancel postcards. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://thanks-io.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://thanks-io.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http thanks-io https://thanks-io.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=thanks-io&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fthanks-io.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "thanks-io": {
      "url": "https://thanks-io.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Thanks.io credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/thanks-io/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Thanks.io API key** (Settings → API Access → API Keys; the key is shown only once). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `thanksio_list_sub_accounts` | read | List sub-accounts |
| `thanksio_get_sub_account` | read | Get sub-account |
| `thanksio_list_mailing_lists` | read | List mailing lists |
| `thanksio_get_mailing_list` | read | Get mailing list |
| `thanksio_list_mailing_list_recipients` | read | List mailing list recipients |
| `thanksio_get_recipient` | read | Get recipient |
| `thanksio_list_creatives` | read | List creatives |
| `thanksio_get_creative` | read | Get creative |
| `thanksio_list_message_templates` | read | List message templates |
| `thanksio_get_message_template` | read | Get message template |
| `thanksio_list_handwriting_styles` | read | List handwriting styles |
| `thanksio_list_orders` | read | List orders |
| `thanksio_track_order` | read | Track order |
| `thanksio_list_order_items` | read | List order items |
| `thanksio_estimate_postcard` | read | Estimate postcard cost |
| `thanksio_create_recipient` | **write** | Create recipient |
| `thanksio_send_postcard` | **write** | Send postcard (paid, physical mail) |
| `thanksio_cancel_order` | **write** | Cancel order |
| `thanksio_usage_status` | meta | Usage status (free-tier meter) |
| `thanksio_request_feature` | meta | Request a missing feature |
| `thanksio_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `thanksio_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/thanks-io/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `thanksio_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `thanksio_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `thanksio_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
