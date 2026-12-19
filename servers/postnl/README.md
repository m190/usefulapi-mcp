# PostNL MCP by usefulapi

Use your [PostNL](https://www.postnl.nl) account from Claude, Cursor, or any MCP client. Read shipment tracking status, history, signatures and recent status changes. Hosted, no local install: connect with your own credentials.

**Live endpoint:** `https://postnl.usefulapi.io/mcp` · **Homepage:** https://usefulapi.io

## Connect

- **Claude** (claude.ai, Desktop): open **Customize → Connectors**, click **+ Add → Add custom connector**, and paste `https://postnl.usefulapi.io/mcp`.
- **Claude Code:** `claude mcp add --transport http postnl https://postnl.usefulapi.io/mcp`, then run `/mcp` to log in.
- **VS Code:** [Add to VS Code](https://vscode.dev/redirect/mcp/install?name=postnl&config=%7B%22type%22%3A%22http%22%2C%22url%22%3A%22https%3A%2F%2Fpostnl.usefulapi.io%2Fmcp%22%7D).
- **Grok Build (formerly Cursor) and other clients:** add the URL as a remote MCP server:

```json
{
  "mcpServers": {
    "postnl": {
      "url": "https://postnl.usefulapi.io/mcp"
    }
  }
}
```

Add only the URL. Do not add an `Authorization` header or an API key to the client config: the server signs you in with OAuth, and the login page asks for your PostNL credentials.

Step-by-step setup, where to find your credentials, and FAQ: https://usefulapi.io/postnl/

<!-- connect:end (generated above, edit below) -->

On first connect you provide the **API key**, found or created in Mijn PostNL Zakelijk → My Account → API Management, and its associated **customer number**. The account needs the Shipping Status API enabled. The server validates them and stores them per user. No keys go in config files.

## Tools

| Tool | Type | What it does |
|------|------|--------------|
| `postnl_get_shipment_status` | read | Get shipment status |
| `postnl_get_status_by_reference` | read | Get shipment status by reference |
| `postnl_get_updated_shipments` | read | Get updated shipments |
| `postnl_get_shipment_signature` | read | Get shipment signature |
| `postnl_status_changes_report` | read | Summarize shipment status changes |
| `postnl_usage_status` | meta | Usage status (free-tier meter) |
| `postnl_request_feature` | meta | Request a missing feature |
| `postnl_upgrade` | meta | Upgrade to Pro, Pro+ or Team |
| `postnl_cancel_subscription` | meta | Cancel the paid plan |

`read` tools are read-only; `write` tools mutate data (clients should confirm them); `meta` tools report usage, manage your subscription or send a feature request.

## Pricing

| Plan | Limit |
|------|-------|
| **Free** | 50 tool calls / month |
| **Pro** (per user) | 10,000 tool calls / month |
| **Pro+** (per user) | 100,000 tool calls / month |

Free has no charge. Pro and Pro+ are billed monthly or yearly; the prices are on [the server's page](https://usefulapi.io/postnl/#pricing) and on [usefulapi.io/pricing](https://usefulapi.io/pricing/).

Each paid plan covers this server only. Ask your AI to run `postnl_upgrade` and choose Pro or Pro+, billed monthly or yearly (it returns a Stripe Checkout link). If you already have Pro, ask to change it to Pro+. The change requires your confirmation, keeps your billing interval and charges the price difference for the rest of the period immediately. Cancel any time with `postnl_cancel_subscription`: your paid plan continues to the end of the paid period, with no refund for the current period, and asking to resume the same plan with `postnl_upgrade` before then undoes the cancel. Or write to support@usefulapi.io.

## License

MIT — see [LICENSE](../LICENSE). Documentation only; the server is hosted.
