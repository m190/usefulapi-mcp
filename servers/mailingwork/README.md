# Mailingwork MCP by usefulapi

Use your [Mailingwork](https://www.mailingwork.de) account from Claude, Cursor, or any MCP client. Read subscriber lists, recipients, e-mails and statistics, and add or update recipients or start their opt-outs. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://mailingwork.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://mailingwork.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http mailingwork https://mailingwork.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=mailingwork&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fmailingwork.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "mailingwork": {
      "url": "https://mailingwork.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Mailingwork credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/mailingwork/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **Mailingwork username** and **Mailingwork password** of a separate API user (Administration → Users) with the Webservice right, and the **web service host** (webservice.mailingwork.de, or webservice.sendnode.com for a white-label account). Mailingwork support must first enable the Webservice module. The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `mailingwork_list_lists` | read | List subscriber lists |
| `mailingwork_list_fields` | read | List subscriber fields |
| `mailingwork_get_recipients` | read | List recipients |
| `mailingwork_get_recipient` | read | Get a recipient |
| `mailingwork_find_recipient` | read | Find a recipient by e-mail |
| `mailingwork_list_mailings` | read | List e-mails |
| `mailingwork_get_mailing` | read | Get an e-mail |
| `mailingwork_get_mailing_statistics` | read | Get e-mail statistics |
| `mailingwork_get_campaign_status` | read | Get campaign status |
| `mailingwork_create_recipient` | **write** | Add a recipient |
| `mailingwork_update_recipient` | **write** | Update a recipient |
| `mailingwork_optout_recipient` | **write** | Opt out a recipient |
| `mailingwork_send_email_to_recipient` | **write** | Send an e-mail to one recipient |
| `mailingwork_usage_status` | meta | Usage status (free-tier meter) |
| `mailingwork_request_feature` | meta | Request a missing feature |
| `mailingwork_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `mailingwork_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/mailingwork/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `mailingwork_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `mailingwork_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `mailingwork_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
