# Donately MCP by usefulapi

Use your [Donately](https://www.donately.com) account from Claude, Cursor, or any MCP client. It reads campaigns, donations, donors, peer-to-peer fundraisers, recurring subscriptions, donation forms and webhooks. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://donately.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://donately.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http donately https://donately.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=donately&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fdonately.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "donately": {
      "url": "https://donately.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Donately credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/donately/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Donately API token** (Donately → Settings → API). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `donately_get_account` | read | Get current account |
| `donately_list_campaigns` | read | List campaigns |
| `donately_get_campaign` | read | Get campaign |
| `donately_list_donations` | read | List donations |
| `donately_get_donation` | read | Get donation |
| `donately_list_people` | read | List people |
| `donately_get_person` | read | Get person |
| `donately_list_fundraisers` | read | List fundraisers |
| `donately_get_fundraiser` | read | Get fundraiser |
| `donately_list_subscriptions` | read | List subscriptions |
| `donately_get_subscription` | read | Get subscription |
| `donately_list_forms` | read | List forms |
| `donately_get_form` | read | Get form |
| `donately_get_form_config` | read | Get form configuration |
| `donately_list_webhooks` | read | List webhooks |
| `donately_get_webhook` | read | Get webhook |
| `donately_usage_status` | meta | Usage status (free-tier meter) |
| `donately_request_feature` | meta | Request a missing feature |
| `donately_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `donately_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/donately/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `donately_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `donately_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `donately_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
