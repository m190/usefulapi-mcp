# ConfigCat MCP by usefulapi

Use your [ConfigCat](https://configcat.com) account from Claude, Cursor, or any MCP client. Read flags, stale flags, segments, webhooks and audit logs, and create flags and tags. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://configcat.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://configcat.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http configcat https://configcat.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=configcat&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fconfigcat.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "configcat": {
      "url": "https://configcat.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your ConfigCat credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/configcat/

<!-- connect:end (generated above, edit below) -->

On first connect you provide **Public API identity** and **Public API secret** (create them in ConfigCat under **My Account → Public API credentials**). The server validates both values and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `configcat_get_me` | read | Get the signed-in user |
| `configcat_list_organizations` | read | List organizations |
| `configcat_list_products` | read | List products |
| `configcat_get_product` | read | Get a product |
| `configcat_list_configs` | read | List configs |
| `configcat_list_environments` | read | List environments |
| `configcat_list_flags` | read | List feature flags |
| `configcat_get_flag` | read | Get a feature flag |
| `configcat_list_stale_flags` | read | List stale flags |
| `configcat_list_tags` | read | List tags |
| `configcat_list_segments` | read | List segments |
| `configcat_list_webhooks` | read | List webhooks |
| `configcat_list_audit_logs` | read | List audit log items |
| `configcat_get_usage_and_quota` | read | Get usage and quota |
| `configcat_create_flag` | **write** | Create a feature flag |
| `configcat_update_flag` | **write** | Update a feature flag's name or hint |
| `configcat_create_tag` | **write** | Create a tag |
| `configcat_usage_status` | meta | Usage status (free-tier meter) |
| `configcat_request_feature` | meta | Request a missing feature |
| `configcat_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `configcat_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/configcat/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `configcat_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `configcat_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `configcat_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
