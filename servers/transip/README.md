# TransIP MCP by usefulapi

Use your [TransIP](https://www.transip.nl) account from Claude, Cursor, or any MCP client. Read domains, DNS records, VPS servers, SSH keys, SSL certificates and invoices, without changing anything. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://transip.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://transip.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http transip https://transip.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=transip&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Ftransip.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "transip": {
      "url": "https://transip.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your TransIP credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/transip/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **TransIP login name** and **TransIP private key** (TransIP control panel: enable API use, then create a private API key). The server validates it and stores it per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `transip_list_domains` | read | List domains |
| `transip_get_domain` | read | Get domain |
| `transip_list_dns_entries` | read | List DNS entries |
| `transip_list_nameservers` | read | List nameservers |
| `transip_list_ssl_certificates` | read | List SSL certificates |
| `transip_list_vps` | read | List VPS servers |
| `transip_get_vps` | read | Get VPS server |
| `transip_list_ssh_keys` | read | List SSH keys |
| `transip_list_invoices` | read | List invoices |
| `transip_get_invoice` | read | Get invoice |
| `transip_usage_status` | meta | Usage status (free-tier meter) |
| `transip_request_feature` | meta | Request a missing feature |
| `transip_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `transip_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/transip/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `transip_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `transip_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `transip_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
