# Porkbun MCP by usefulapi

Use your [Porkbun](https://porkbun.com) account from Claude, Cursor, or any MCP client. Read domains, nameservers, URL forwards, DNS records and public TLD data, and create, edit or delete DNS records. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://porkbun.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://porkbun.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http porkbun https://porkbun.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=porkbun&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fporkbun.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "porkbun": {
      "url": "https://porkbun.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your Porkbun credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/porkbun/

<!-- connect:end (generated above, edit below) -->

On first connect you provide a **Porkbun API key** (starts with pk1_) and a **Porkbun secret API key** (starts with sk1_), created under API access in Porkbun. Enable API access for each domain you manage, and leave IP restriction off or allow Cloudflare addresses. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `porkbun_list_domains` | read | List domains |
| `porkbun_get_domain` | read | Get domain |
| `porkbun_get_nameservers` | read | Get nameservers |
| `porkbun_get_glue_records` | read | Get glue records |
| `porkbun_get_url_forwards` | read | List URL forwards |
| `porkbun_check_domain` | read | Check domain availability |
| `porkbun_get_pricing` | read | Get TLD pricing |
| `porkbun_get_account_balance` | read | Get account balance |
| `porkbun_list_dns_records` | read | List DNS records |
| `porkbun_get_dns_records_by_name_type` | read | Get DNS records by name and type |
| `porkbun_create_dns_record` | **write** | Create DNS record |
| `porkbun_edit_dns_record` | **write** | Edit DNS record |
| `porkbun_delete_dns_record` | **write** | Delete DNS record |
| `porkbun_usage_status` | meta | Usage status (free-tier meter) |
| `porkbun_request_feature` | meta | Request a missing feature |
| `porkbun_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `porkbun_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/porkbun/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `porkbun_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `porkbun_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `porkbun_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
