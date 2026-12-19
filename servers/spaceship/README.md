# Spaceship MCP by usefulapi

Use your [Spaceship](https://www.spaceship.com) account from Claude, Cursor, or any MCP client. It reads domains, nameservers, DNS records, contacts and supported TLDs. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://spaceship.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://spaceship.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http spaceship https://spaceship.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=spaceship&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fspaceship.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "spaceship": {
      "url": "https://spaceship.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Spaceship credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/spaceship/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Spaceship API key** and a **Spaceship API secret** (create the pair in Spaceship under **API Manager**). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `spaceship_list_domains` | read | List domains |
| `spaceship_get_domain` | read | Get domain details |
| `spaceship_get_domain_personal_nameservers` | read | Get personal nameservers |
| `spaceship_list_dns_records` | read | List DNS records |
| `spaceship_get_contact` | read | Get contact details |
| `spaceship_list_tlds` | read | List supported TLDs |
| `spaceship_get_async_operation` | read | Get async operation status |
| `spaceship_usage_status` | meta | Usage status (free-tier meter) |
| `spaceship_request_feature` | meta | Request a missing feature |
| `spaceship_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `spaceship_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/spaceship/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `spaceship_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `spaceship_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `spaceship_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
